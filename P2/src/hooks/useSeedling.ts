import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent as ReactMouseEvent,
} from "react"
import {
  CONSUMED_KEY,
  INBOX_KEY,
  JOURNAL_KEY,
  PLANTINGS_KEY,
  PROFILE_KEY,
  SETTINGS_KEY,
  STUDY_KEY,
  TOUR_KEY,
  defaultSettings,
  emailConfigured,
  emptyProfile,
  emptyStudy,
} from "../constants"
import { buildChain } from "../lib/chain"
import { buildStudyCsv, downloadCsv as saveCsv } from "../lib/csv"
import { seasonFromDate, todayLabel } from "../lib/date"
import { isEmail, mailtoHref as buildMailto, sendOneEmail } from "../lib/email"
import { makeThumb } from "../lib/image"
import {
  buildInviteLink,
  chainForInvite,
  hasInviteParam,
  resolveArrival,
} from "../lib/invite"
import { playSound } from "../lib/sound"
import { loadJSON, removeKeys, saveJSON, trySaveJSON } from "../lib/storage"
import type {
  BranchNotice,
  EmailStatus,
  InboxSeed,
  JournalEntry,
  PhotoSelection,
  PlantOrigin,
  Planting,
  Profile,
  Screen,
  Season,
  Settings,
  SoundKind,
  StudyData,
  StudyStep,
  TaskRun,
} from "../types"
import { useLeaves } from "./useLeaves"
import { useToast } from "./useToast"

/**
 * The single controller for Seedling Chain. It owns all state and actions and
 * hands plain values and callbacks to the (presentational) components.
 */
export function useSeedling() {
  // What the person arrived with (an invitation link, or nothing). Pure, so it is safe to run twice.
  const [arrival] = useState(() =>
    resolveArrival(
      loadJSON<InboxSeed[]>(INBOX_KEY, []),
      loadJSON<string[]>(CONSUMED_KEY, []),
      todayLabel(),
    ),
  )
  const [screen, setScreen] = useState<Screen>(() =>
    arrival.focusId !== null ? "receive" : "home",
  )
  const [kindness, setKindness] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedPlant, setSelectedPlant] = useState("")
  const [plantNote, setPlantNote] = useState("")
  const [photo, setPhoto] = useState<PhotoSelection | null>(null)
  const [invites, setInvites] = useState(["", "", ""])
  const [inviteCount, setInviteCount] = useState(1)
  const [facilitatorOpen, setFacilitatorOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [inbox, setInbox] = useState<InboxSeed[]>(arrival.inbox)
  const [activeSeedId, setActiveSeedId] = useState<number | null>(arrival.focusId)
  // The planting whose invitation link is being sent from the invite screen.
  const [invitePlantingId, setInvitePlantingId] = useState<number | null>(null)
  const [profile, setProfile] = useState<Profile>(() => ({
    ...emptyProfile,
    ...loadJSON<Partial<Profile>>(PROFILE_KEY, {}),
  }))
  const [profileDraft, setProfileDraft] = useState<Profile>(profile)
  const [profileEditorOpen, setProfileEditorOpen] = useState(false)
  const [locationStatus, setLocationStatus] = useState("")
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [simulatedPlant, setSimulatedPlant] = useState(false)
  const [settings, setSettings] = useState<Settings>(() => ({
    ...defaultSettings,
    ...loadJSON<Partial<Settings>>(SETTINGS_KEY, {}),
  }))
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle")
  const [demoSend, setDemoSend] = useState(false)
  const [emailError, setEmailError] = useState("")
  const [unsent, setUnsent] = useState<string[]>([])
  const [plantOrigin, setPlantOrigin] = useState<PlantOrigin>("kindness")
  const [journal, setJournal] = useState<JournalEntry[]>(() =>
    loadJSON<JournalEntry[]>(JOURNAL_KEY, []),
  )
  const [plantings, setPlantings] = useState<Planting[]>(() =>
    loadJSON<Planting[]>(PLANTINGS_KEY, []),
  )
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState("")
  const [reflectChoice, setReflectChoice] = useState("")
  const [reflectText, setReflectText] = useState("")
  const [tourOpen, setTourOpen] = useState(
    () => !loadJSON<boolean>(TOUR_KEY, false) && !hasInviteParam(),
  )
  const [tourStep, setTourStep] = useState(0)
  const [branch, setBranch] = useState<BranchNotice | null>(null)
  const [study, setStudy] = useState<StudyData>(() => ({
    ...emptyStudy,
    ...loadJSON<Partial<StudyData>>(STUDY_KEY, {}),
    active: false,
  }))
  const [studyStep, setStudyStep] = useState<StudyStep | null>(null)
  const [studyTask, setStudyTask] = useState(1)
  const [taskRun, setTaskRun] = useState<TaskRun | null>(null)
  const [now, setNow] = useState(Date.now())

  const logoPressTimer = useRef<number | null>(null)
  const eventLog = useRef<string[]>([])
  const startTime = useRef(Date.now())
  const currentEntry = useRef<number | null>(null)
  const missedRef = useRef(0)
  const taskRunRef = useRef(taskRun)
  taskRunRef.current = taskRun
  const settingsRef = useRef(settings)
  settingsRef.current = settings

  const { toastMessage, toastKey, showToast, dismissToast } = useToast(
    () => !!taskRunRef.current,
  )
  const { leaves, spawnLeaves } = useLeaves()

  useEffect(() => saveJSON(SETTINGS_KEY, settings), [settings])
  useEffect(() => saveJSON(JOURNAL_KEY, journal), [journal])
  useEffect(() => saveJSON(PLANTINGS_KEY, plantings), [plantings])
  useEffect(() => saveJSON(STUDY_KEY, study), [study])
  useEffect(() => saveJSON(INBOX_KEY, inbox), [inbox])

  // Once the arriving seed is safely saved, tidy the long invitation link out of the address bar,
  // so a refresh cannot add it again. If storage is blocked we leave the link in place.
  useEffect(() => {
    if (!hasInviteParam()) return
    if (trySaveJSON(INBOX_KEY, inbox)) {
      window.history.replaceState(null, "", window.location.pathname + window.location.hash)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!taskRun) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [taskRun])

  useEffect(() => {
    if (!branch) return
    const id = window.setTimeout(() => setBranch(null), 7000)
    return () => window.clearTimeout(id)
  }, [branch])

  const log = (event: string) => {
    const seconds = ((Date.now() - startTime.current) / 1000).toFixed(1)
    eventLog.current.push(`${seconds}s ${event}`)
  }

  const play = (kind: SoundKind, delay = 0) => {
    if (!settingsRef.current.sounds) return
    if (delay) window.setTimeout(() => playSound(kind), delay)
    else playSound(kind)
  }

  const go = (next: Screen) => {
    log(`screen:${next}`)
    setScreen(next)
    window.scrollTo(0, 0)
  }
  const goHome = () => go("home")

  useEffect(() => {
    const reveal = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return
      if (event.shiftKey && event.key.toLowerCase() === "f")
        setFacilitatorOpen(true)
    }
    window.addEventListener("keydown", reveal)
    return () => window.removeEventListener("keydown", reveal)
  }, [])

  /* ------------------------------ study ----------------------------- */

  const finishTask = (n: number, ok: boolean) => {
    const run = taskRunRef.current
    if (!run || run.n !== n) return
    const seconds = Math.round((Date.now() - run.start) / 1000)
    taskRunRef.current = null
    setTaskRun(null)
    log(`study task ${n} end success=${ok} time=${seconds}s`)
    setStudy((current) => ({
      ...current,
      times: { ...current.times, [n]: seconds },
      success: { ...current.success, [n]: ok },
      missed: { ...current.missed, [n]: missedRef.current },
    }))
    window.setTimeout(() => setStudyStep("rating"), 700)
  }

  const startTask = (n: number) => {
    missedRef.current = 0
    const run = { n, start: Date.now() }
    taskRunRef.current = run
    setTaskRun(run)
    setNow(Date.now())
    setStudyStep(null)
    log(`study task ${n} start`)
    if (n === 1) {
      setKindness("")
      setSelectedTags([])
      setInvites(["", "", ""])
      setInviteCount(1)
      currentEntry.current = null
      go("home")
    }
    if (n === 2) go("invite")
    if (n === 3) {
      setInbox([{ id: Date.now(), date: todayLabel() }])
      go("home")
    }
  }

  const beginStudy = () => {
    setStudy({ ...emptyStudy, active: true })
    setStudyTask(1)
    setStudyStep("consent")
    setTourOpen(false)
    setInbox([])
    setFacilitatorOpen(false)
    eventLog.current = []
    startTime.current = Date.now()
    log("study mode started")
  }

  const endStudy = () => {
    setStudy((current) => ({ ...current, active: false }))
    setStudyStep(null)
    taskRunRef.current = null
    setTaskRun(null)
    setInbox([])
    go("home")
  }

  const buildCsv = () => buildStudyCsv(study, eventLog.current)
  const downloadCsv = () => saveCsv(buildCsv(), study.pid)
  const copyCsv = () =>
    navigator.clipboard?.writeText(buildCsv()).catch(() => undefined)
  const copyEventLog = () =>
    navigator.clipboard
      ?.writeText(eventLog.current.join("\n"))
      .catch(() => undefined)

  /* ------------------- every press: sound and leaves ---------------- */

  const onShellClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    if (taskRunRef.current) {
      const interactive = target.closest(
        "button, a, input, textarea, label, select, summary",
      )
      if (!interactive) missedRef.current += 1
    }
    const el = target.closest(
      "button, label.photo-upload",
    ) as HTMLElement | null
    if (!el || (el as HTMLButtonElement).disabled) return
    const quiet = !!el.closest(
      ".facilitator-panel, .study-overlay, .tour, .branch-notice",
    )
    if (el.classList.contains("button-primary")) play("drop")
    else if (
      el.classList.contains("tag") ||
      el.classList.contains("plant-option") ||
      el.classList.contains("switch") ||
      el.classList.contains("scale-btn")
    )
      play("tick")
    else play("rustle")
    if (!settingsRef.current.motion || quiet) return
    spawnLeaves(el.getBoundingClientRect())
  }

  /* ----------------------------- profile ---------------------------- */

  const openProfileEditor = () => {
    setProfileDraft(profile)
    setLocationStatus("")
    setProfileEditorOpen(true)
  }

  const saveProfile = () => {
    if (!profileDraft.name.trim()) {
      showToast("Please enter your name")
      return
    }
    if (!isEmail(profileDraft.email.trim())) {
      showToast("Please enter a valid email address")
      return
    }
    const next: Profile = {
      name: profileDraft.name.trim(),
      email: profileDraft.email.trim(),
      location: profileDraft.location.trim(),
    }
    const stored = trySaveJSON(PROFILE_KEY, next)
    setProfile(next)
    setProfileEditorOpen(false)
    play("chime", 120)
    showToast(
      stored
        ? `Welcome, ${next.name}. Profile saved on this device`
        : "Profile set for this session only (storage blocked)",
    )
  }

  const deleteProfile = () => {
    removeKeys([PROFILE_KEY])
    setProfile(emptyProfile)
    setProfileDraft(emptyProfile)
    setProfileEditorOpen(false)
    showToast("Profile removed from this device")
  }

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("Location access is not available in this browser.")
      return
    }
    setLocationStatus("Waiting for location permission…")
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude.toFixed(2)
        const longitude = position.coords.longitude.toFixed(2)
        setProfileDraft((current) => ({
          ...current,
          location: `Approx. ${latitude}, ${longitude}`,
        }))
        setLocationStatus(
          "Approximate location added. You can edit or remove it before saving.",
        )
      },
      (error) => {
        setLocationStatus(
          error.code === error.PERMISSION_DENIED
            ? "Location permission was not granted. You can enter a location yourself."
            : "Could not get your location. You can enter it yourself.",
        )
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    )
  }

  const toggleSetting = (key: "sounds" | "motion" | "decor") =>
    setSettings((current) => ({ ...current, [key]: !current[key] }))

  /* ----------------------------- actions ---------------------------- */

  const startRecording = () => {
    log("task1 start")
    currentEntry.current = null
    setInvitePlantingId(null)
    setKindness("")
    setSelectedTags([])
    setInvites(["", "", ""])
    setInviteCount(1)
    go("record")
  }

  const beginPlant = (origin: PlantOrigin) => {
    setPlantOrigin(origin)
    setSelectedPlant("")
    setPlantNote("")
    setPhoto(null)
    if (origin === "kindness") {
      setEmailStatus("idle")
      setEmailError("")
      setUnsent([])
      const id = currentEntry.current ?? Date.now()
      currentEntry.current = id
      setJournal((list) =>
        list.some((entry) => entry.id === id)
          ? list.map((entry) =>
              entry.id === id
                ? { ...entry, text: kindness.trim(), tags: selectedTags }
                : entry,
            )
          : [
              {
                id,
                text: kindness.trim(),
                tags: selectedTags,
                date: todayLabel(),
              },
              ...list,
            ],
      )
    }
    go("plant")
  }

  const handlePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const url = await makeThumb(file)
    if (url) setPhoto({ name: file.name, url })
  }

  const choosePlant = (title: string) => {
    log(`plant:${title}`)
    setSelectedPlant(title)
  }

  /** Removes a seed from the inbox and remembers its link, so it cannot be added again. */
  const consumeSeed = (seed: InboxSeed | undefined) => {
    if (!seed) return
    setInbox((list) => list.filter((item) => item.id !== seed.id))
    setActiveSeedId((current) => (current === seed.id ? null : current))
    if (seed.token) {
      const used = loadJSON<string[]>(CONSUMED_KEY, [])
      if (!used.includes(seed.token)) saveJSON(CONSUMED_KEY, [...used, seed.token].slice(-100))
    }
  }

  const submitPlant = () => {
    log(`planted:${selectedPlant}`)
    const isFriend = plantOrigin === "maya"
    if (!isFriend && currentEntry.current !== null && photo?.url) {
      const entryId = currentEntry.current
      const thumb = photo.url
      setJournal((list) =>
        list.map((entry) =>
          entry.id === entryId ? { ...entry, photo: thumb } : entry,
        ),
      )
    }

    const seed = isFriend ? inbox.find((item) => item.id === activeSeedId) : undefined
    const from: Planting["from"] = isFriend ? "friend" : "kindness"
    // Going back from the invite screen and planting again replaces the planting instead of duplicating it.
    const previous = plantings.find((item) => item.id === invitePlantingId && item.from === from)
    const id = previous ? previous.id : Date.now()

    let ancestors: Planting["ancestors"]
    let ancestorTotal: Planting["ancestorTotal"]
    if (isFriend && !study.active) {
      ancestors = seed?.chain ?? previous?.ancestors ?? []
      ancestorTotal = seed?.total ?? previous?.ancestorTotal ?? ancestors.length
    }

    const planting: Planting = {
      id,
      title: selectedPlant,
      note: plantNote.trim(),
      photo: photo?.url ?? "",
      date: todayLabel(),
      from,
      ...(ancestors ? { ancestors, ancestorTotal } : {}),
    }
    setPlantings((list) =>
      previous ? list.map((item) => (item.id === id ? planting : item)) : [planting, ...list],
    )

    if (isFriend && study.active) {
      setSimulatedPlant(true)
      setInbox([])
      play("chime", 180)
      go("chain")
      finishTask(3, true)
    } else if (isFriend) {
      consumeSeed(seed)
      setInvitePlantingId(id)
      play("chime", 180)
      go("invite") // the invitee can now pass the chain on
    } else {
      setInvitePlantingId(id)
      go("invite")
      finishTask(1, true)
    }
  }

  const finishReflection = (skipped: boolean) => {
    log(
      skipped
        ? "reflection skipped"
        : `reflection:${reflectChoice || "no choice"} ${reflectText.trim()}`,
    )
    go("invite")
    finishTask(1, true)
  }

  const showBranch = (status: EmailStatus, demo: boolean) => {
    if (status === "sent")
      setBranch({
        kind: "sent",
        title: "Your email was sent",
        text: demo
          ? "Your invitation is on its way, privately. (In this study, nothing is actually emailed.)"
          : "Your invitation is on its way, privately.",
      })
    else if (status === "partial")
      setBranch({
        kind: "partial",
        title: "Some emails were sent",
        text: "A few went through. You can send the rest from your email app.",
      })
    else
      setBranch({
        kind: "notsent",
        title: "Your email was not sent",
        text: "It wasn’t sent automatically. You can send it from your email app.",
      })
  }

  const setInviteAt = (index: number, value: string) => {
    const next = [...invites]
    next[index] = value
    setInvites(next)
  }

  const sendInvites = async () => {
    const list = invites.map((item) => item.trim()).filter(Boolean)
    if (list.some((item) => !isEmail(item))) {
      setEmailError("Please check that each email address is complete.")
      showToast("Please check the email address")
      return
    }
    setEmailError("")
    if (study.active) {
      setDemoSend(true)
      setUnsent([])
      setEmailStatus("sent")
      log(`study demo invitations: ${list.length}`)
      play("send", 150)
      showBranch("sent", true)
      go("sent")
      finishTask(2, true)
      return
    }
    setDemoSend(false)
    if (!emailConfigured) {
      setUnsent(list)
      setEmailStatus("manual")
      log("email service not configured: manual fallback offered")
      play("send", 150)
      showBranch("manual", false)
      go("sent")
      return
    }
    setEmailStatus("sending")
    const invitePlanting = plantings.find((item) => item.id === invitePlantingId)
    const details = {
      link: buildInviteLink(invitePlanting),
      fromName: profile.name,
      chainLength: invitePlanting ? chainForInvite(invitePlanting).total : 1,
    }
    const results = await Promise.all(list.map((address) => sendOneEmail(address, details)))
    const okCount = results.filter(Boolean).length
    const status: EmailStatus =
      okCount === list.length ? "sent" : okCount === 0 ? "failed" : "partial"
    setUnsent(list.filter((_, index) => !results[index]))
    setEmailStatus(status)
    log(`emails sent:${okCount}/${list.length}`)
    play("send", 150)
    showBranch(status, false)
    go("sent")
  }

  const skipInvites = () => {
    log("skipped invites")
    setEmailStatus("idle")
    setUnsent([])
    setInvites(["", "", ""])
    go("sent")
    finishTask(2, true)
  }

  const currentInviteLink = () =>
    buildInviteLink(plantings.find((item) => item.id === invitePlantingId))
  const mailtoHref = () => buildMailto(unsent, currentInviteLink())
  const canCopyInviteLink = invitePlantingId !== null && !study.active

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(currentInviteLink())
      showToast("Invitation link copied")
    } catch {
      showToast("Couldn’t copy. Use the email button instead")
    }
  }

  /* ------------------------------ journal --------------------------- */

  const startEdit = (entry: JournalEntry) => {
    setEditingId(entry.id)
    setEditText(entry.text)
  }
  const saveEdit = () => {
    setJournal((list) =>
      list.map((entry) =>
        entry.id === editingId ? { ...entry, text: editText.trim() } : entry,
      ),
    )
    setEditingId(null)
  }
  const deleteJournalEntry = (id: number) =>
    setJournal((list) => list.filter((item) => item.id !== id))
  const removePlanting = (id: number) =>
    setPlantings((list) => list.filter((entry) => entry.id !== id))

  /* ----------------------------- data reset ------------------------- */

  const deleteAllData = () => {
    removeKeys([
      JOURNAL_KEY,
      PLANTINGS_KEY,
      STUDY_KEY,
      TOUR_KEY,
      PROFILE_KEY,
      INBOX_KEY,
      CONSUMED_KEY,
    ])
    setJournal([])
    setPlantings([])
    setStudy(emptyStudy)
    setInbox([])
    setActiveSeedId(null)
    setInvitePlantingId(null)
    setProfile(emptyProfile)
    setProfileDraft(emptyProfile)
    setProfileEditorOpen(false)
    setConfirmDelete(false)
    setSettingsOpen(false)
    log("all local data deleted")
  }

  const resetAll = () => {
    dismissToast()
    setScreen("home")
    setKindness("")
    setSelectedTags([])
    setSelectedPlant("")
    setPlantNote("")
    setPhoto(null)
    setInvites(["", "", ""])
    setInviteCount(1)
    setSimulatedPlant(false)
    setPlantOrigin("kindness")
    setEmailStatus("idle")
    setEmailError("")
    setUnsent([])
    setFacilitatorOpen(false)
    setInvitePlantingId(null)
    currentEntry.current = null
    eventLog.current = []
    startTime.current = Date.now()
    log("reset")
  }

  const closeSettings = () => {
    setSettingsOpen(false)
    setConfirmDelete(false)
  }

  /* ------------------------------ seeds ----------------------------- */

  const activeSeed = inbox.find((item) => item.id === activeSeedId) ?? null

  const acceptSeed = (id?: number) => {
    log("task3 accepted seed")
    setActiveSeedId(id ?? activeSeed?.id ?? inbox[0]?.id ?? null)
    setInvitePlantingId(null)
    beginPlant("maya")
  }

  const laterSeed = () => {
    log("not right now")
    goHome()
    finishTask(3, true)
  }

  const declineSeed = (id?: number) => {
    log("declined quietly")
    play("wind", 120)
    if (study.active) setInbox([])
    else consumeSeed(inbox.find((item) => item.id === (id ?? activeSeedId)) ?? inbox[0])
    go("declined")
    finishTask(3, true)
  }

  const simulateInviteePlanting = () => {
    log("SIM invitee planted")
    setSimulatedPlant(true)
    setFacilitatorOpen(false)
    play("chime", 180)
    go("chain")
  }

  const startLogoPress = () => {
    logoPressTimer.current = window.setTimeout(
      () => setFacilitatorOpen(true),
      900,
    )
  }
  const stopLogoPress = () => {
    if (logoPressTimer.current) window.clearTimeout(logoPressTimer.current)
  }

  const closeTour = () => {
    saveJSON(TOUR_KEY, true)
    setTourOpen(false)
  }
  const openTour = () => {
    setTourStep(0)
    setTourOpen(true)
  }

  const onLogo = () => {
    if (screen !== "home") goHome()
  }

  /* ----------------------------- derived ---------------------------- */

  const season: Season =
    settings.season === "auto" ? seasonFromDate(new Date()) : settings.season
  const hasInvites = invites.some((invite) => invite.trim())
  const chain = buildChain(plantings, simulatedPlant)
  const tabScreens: Screen[] = ["home", "chain", "plantings", "journal", "messages", "learn"]
  const showTabs = tabScreens.includes(screen)
  const elapsed = taskRun ? Math.max(0, Math.floor((now - taskRun.start) / 1000)) : 0
  const clock = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`

  return {
    // navigation
    screen, go, goHome, onLogo, startLogoPress, stopLogoPress,
    // record / plant
    kindness, setKindness, selectedPlant, choosePlant, plantNote, setPlantNote,
    photo, setPhoto, handlePhoto, plantOrigin, startRecording, beginPlant, submitPlant,
    // reflect
    reflectChoice, setReflectChoice, reflectText, setReflectText, finishReflection,
    // invite
    invites, inviteCount, setInviteCount, setInviteAt, emailError, setEmailError,
    emailStatus, demoSend, unsent, hasInvites, sendInvites, skipInvites, mailtoHref,
    branch, setBranch,
    // lists
    journal, plantings, inbox, editingId, setEditingId, editText, setEditText,
    startEdit, saveEdit, deleteJournalEntry, removePlanting,
    acceptSeed, laterSeed, declineSeed, activeSeed, canCopyInviteLink, copyInviteLink,
    chain,
    // tour
    tourOpen, tourStep, setTourStep, closeTour, openTour,
    // settings / profile
    settings, setSettings, toggleSetting, settingsOpen, setSettingsOpen, closeSettings,
    confirmDelete, setConfirmDelete, deleteAllData,
    profile, profileDraft, setProfileDraft, profileEditorOpen, setProfileEditorOpen,
    locationStatus, openProfileEditor, saveProfile, deleteProfile, useCurrentLocation,
    // toast / leaves
    toastMessage, toastKey, dismissToast, leaves,
    // facilitator / study
    facilitatorOpen, setFacilitatorOpen, simulatedPlant, setSimulatedPlant,
    simulateInviteePlanting, resetAll, copyEventLog,
    study, setStudy, studyStep, setStudyStep, studyTask, setStudyTask,
    taskRun, clock, startTask, finishTask, beginStudy, endStudy, downloadCsv, copyCsv,
    // shell
    season, showTabs, onShellClick,
  }
}

export type SeedlingController = ReturnType<typeof useSeedling>
