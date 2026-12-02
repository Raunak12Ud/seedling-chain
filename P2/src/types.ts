export type Screen =
  | "home"
  | "record"
  | "plant"
  | "reflect"
  | "invite"
  | "sent"
  | "receive"
  | "declined"
  | "chain"
  | "plantings"
  | "journal"
  | "messages"
  | "learn"

export type IconName =
  | "arrow-left"
  | "arrow-right"
  | "book"
  | "check"
  | "chevron-right"
  | "close"
  | "flower"
  | "image"
  | "leaf"
  | "link"
  | "lock"
  | "mail"
  | "pin"
  | "plus"
  | "settings"
  | "sprout"
  | "tree"
  | "user"

export type EmailStatus = "idle" | "sending" | "sent" | "partial" | "failed" | "manual"
export type SoundKind = "rustle" | "tick" | "drop" | "chime" | "wind" | "send"
export type Season = "spring" | "summer" | "autumn" | "winter"
export type SeasonChoice = Season | "auto"
export type StudyStep = "consent" | "background" | "brief" | "task" | "rating" | "exit" | "done"
export type PlantOrigin = "kindness" | "maya"
export type PlantKind = "tree" | "seed" | "herb" | "cutting" | "community"
export type BranchKind = "sent" | "partial" | "notsent"

export interface PhotoSelection {
  name: string
  url: string
}

export interface Profile {
  name: string
  email: string
  location: string
}

export interface Settings {
  sounds: boolean
  motion: boolean
  decor: boolean
  season: SeasonChoice
}

export interface Leaf {
  id: number
  x: number
  y: number
  dx: number
  dy: number
  rot: number
  dur: number
  color: string
}

/** One planting in a chain, as carried inside an invitation link. No names, emails or photos. */
export interface ChainLink {
  kind: number
  note: string
  day: number
}

export interface InboxSeed {
  id: number
  date: string
  /** The invitation link's payload, used so one link is never added twice. */
  token?: string
  /** Plantings that came before the person who sent this seed (oldest first). */
  chain?: ChainLink[]
  /** Total plantings in the chain so far (may exceed chain.length for long chains). */
  total?: number
}

export interface JournalEntry {
  photo?: string
  id: number
  text: string
  tags: string[]
  date: string
}

export interface Planting {
  id: number
  title: string
  note: string
  photo: string
  date: string
  from: "kindness" | "friend"
  /** Set only on plantings that continued a real invitation: the plantings before this one. */
  ancestors?: ChainLink[]
  ancestorTotal?: number
}

export interface StudyData {
  active: boolean
  pid: string
  consent: boolean
  bg: Record<string, string>
  times: Record<number, number>
  success: Record<number, boolean>
  missed: Record<number, number>
  ease: Record<number, number>
  pressure: Record<number, number>
  exit: Record<string, string>
}

export interface BranchNotice {
  kind: BranchKind
  title: string
  text: string
}

export interface ChainItem {
  key: string
  tag: string
  title: string
  note?: string
  time: string
  photo?: string
  art: PlantKind
  example?: boolean
  grown?: boolean
}

export interface TaskRun {
  n: number
  start: number
}
