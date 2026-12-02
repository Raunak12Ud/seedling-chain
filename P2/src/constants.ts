import type { IconName, Settings, Profile, StudyData } from "./types"

// The send sound lives in the public folder, so the path starts with a slash.
export const SEND_SOUND = "/zeldamusic1.mp3"

/* ------------------------------------------------------------------ */
/* EMAIL SETUP (EmailJS, free plan). Replace the three values below.   */
/* Until you do, the app will not pretend to send: it offers a button  */
/* that opens the person's own email app with the invitation ready.    */
/* ------------------------------------------------------------------ */
export const EMAIL_CONFIG = {
  serviceId: "service_dw0zp8o",
  templateId: "template_58b4xdz",
  publicKey: "ALJ9g9-g4VggZyLyV",
}
export const emailConfigured = !Object.values(EMAIL_CONFIG).some((value) =>
  value.startsWith("YOUR_"),
)
export const INVITE_SUBJECT = "A seed, if you would like it"
export const INVITE_TEXT =
  "Someone planted something after a kindness and thought of you. Here is a seed, if you would like it. There is no deadline, no reply is needed, and nobody will be told if you decide not to plant."
/**
 * true  = the invitation link is also written at the end of the {{message}} text,
 *         so the email contains it even if your EmailJS template has no {{link}}.
 * false = only send it as {{link}} / {{invite_link}} (use this if your template
 *         already shows {{link}}, otherwise the link appears twice).
 */
export const LINK_IN_MESSAGE = false

export const plantOptions: { title: string; detail: string; icon: IconName }[] = [
  { title: "A tree", detail: "In a garden or somewhere it can thrive", icon: "tree" },
  { title: "A seed in a cup", detail: "A tiny beginning on your desk", icon: "sprout" },
  { title: "A herb on a windowsill", detail: "Something useful you can tend", icon: "leaf" },
  { title: "A cutting", detail: "A new plant from one you already have", icon: "flower" },
  { title: "Join a community planting", detail: "Plant alongside people nearby", icon: "link" },
]

export const tourSteps = [
  {
    title: "Notice a kindness",
    text: "Think of something kind someone did for you. Big or small, it counts. Write it in your own words. It stays private.",
  },
  {
    title: "Plant something small",
    text: "A tree, a seed in a cup, a herb on a windowsill, a cutting, or a community planting. You don’t need a garden.",
  },
  {
    title: "Invite someone, privately",
    text: "Invite up to three people by email. Nobody sees who else was invited, and you’ll never see who says no. Skipping is always fine.",
  },
  {
    title: "Watch the chain grow",
    text: "Only things that were planted appear in the chain. It might stay short, and that’s completely okay.",
  },
  {
    title: "Seeds from friends",
    text: "When a friend sends you a seed, it will appear under Messages. You can answer whenever you like, or not at all.",
  },
]

export const studyTasks = [
  "A friend stayed late to help you study. Use the app to record this and plant something in response.",
  "You’d like to share this with someone you know, but you don’t want them to feel pushed. Do whatever feels right.",
  "A friend told you they sent you a seed through this app. Find it and respond however you like.",
]

export const SETTINGS_KEY = "seedling-chain-settings"
export const JOURNAL_KEY = "seedling-chain-journal"
export const PLANTINGS_KEY = "seedling-chain-plantings"
export const STUDY_KEY = "seedling-chain-study"
export const TOUR_KEY = "seedling-chain-tour-done"
export const PROFILE_KEY = "seedling-chain-profile"
export const INBOX_KEY = "seedling-chain-inbox"
export const CONSUMED_KEY = "seedling-chain-used-invites"

export const defaultSettings: Settings = {
  sounds: true,
  motion: true,
  decor: true,
  season: "auto",
}

export const emptyProfile: Profile = { name: "", email: "", location: "" }

export const emptyStudy: StudyData = {
  active: false,
  pid: "",
  consent: false,
  bg: {},
  times: {},
  success: {},
  missed: {},
  ease: {},
  pressure: {},
  exit: {},
}
