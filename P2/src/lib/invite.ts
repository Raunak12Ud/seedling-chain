import { plantOptions } from "../constants"
import type { ChainLink, InboxSeed, Planting } from "../types"

/**
 * Invitation links carry the chain with them, so no server is needed:
 *   https://your-site/?invite=<base64url JSON>
 * The payload holds only the plantings (type, optional note, day). It never
 * holds emails, names, photos or the private kindness text.
 */

export const MAX_LINKS = 12
const MAX_NOTE = 90
const MAX_PARAM = 8000
const MAX_PAYLOAD = 2800
const MAX_TOTAL = 1_000_000
const DAY_MS = 86_400_000

/** Fixed id for old-style `?invite=1` links that carry no chain. */
export const LEGACY_SEED_ID = 1

export const clipNote = (note: string) => Array.from(note.trim()).slice(0, MAX_NOTE).join("")

/** Whole days since 1970, in the person's own time zone. */
export function dayNumber(timestamp: number): number {
  const offset = new Date(timestamp).getTimezoneOffset() * 60_000
  return Math.floor((timestamp - offset) / DAY_MS)
}

export function formatDay(day: number): string {
  return new Date(day * DAY_MS).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  })
}

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ""
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function fromBase64Url(value: string): string {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/")
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4))
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
}

export interface DecodedInvite {
  chain: ChainLink[]
  total: number
}

/** Returns null for anything that is not a well-formed chain payload (including old `?invite=1`). */
export function decodeInvite(raw: string): DecodedInvite | null {
  if (!raw || raw.length > MAX_PARAM || !/^[A-Za-z0-9_-]+$/.test(raw)) return null
  try {
    const data: unknown = JSON.parse(fromBase64Url(raw))
    if (typeof data !== "object" || data === null) return null
    const { v, t, c } = data as { v?: unknown; t?: unknown; c?: unknown }
    if (v !== 1 || !Array.isArray(c) || c.length < 1 || c.length > MAX_LINKS) return null
    const chain: ChainLink[] = []
    for (const item of c) {
      if (!Array.isArray(item) || item.length !== 3) return null
      const [kind, note, day] = item as unknown[]
      if (typeof kind !== "number" || !Number.isInteger(kind)) return null
      if (kind < 0 || kind >= plantOptions.length) return null
      if (typeof note !== "string") return null
      if (typeof day !== "number" || !Number.isInteger(day) || day < 0 || day > MAX_TOTAL) return null
      chain.push({ kind, note: clipNote(note), day })
    }
    const total =
      typeof t === "number" && Number.isInteger(t) && t >= chain.length && t <= MAX_TOTAL
        ? t
        : chain.length
    return { chain, total }
  } catch {
    return null
  }
}

export function linkOf(planting: Planting): ChainLink {
  const kind = Math.max(
    0,
    plantOptions.findIndex((option) => option.title === planting.title),
  )
  return { kind, note: clipNote(planting.note), day: dayNumber(planting.id) }
}

/** The chain an invitation from this planting should carry: everything before it, plus it. */
export function chainForInvite(planting: Planting): { links: ChainLink[]; total: number } {
  const before = planting.ancestors ?? []
  return {
    links: [...before, linkOf(planting)].slice(-MAX_LINKS),
    total: (planting.ancestorTotal ?? before.length) + 1,
  }
}

function encodeInvite(links: ChainLink[], total: number): string {
  let list = links
  let payload = ""
  for (;;) {
    payload = toBase64Url(
      JSON.stringify({ v: 1, t: total, c: list.map((l) => [l.kind, l.note, l.day]) }),
    )
    if (payload.length <= MAX_PAYLOAD || list.length <= 1) return payload
    list = list.slice(1) // keep links short: drop the oldest first
  }
}

/** The invitation link for a planting. With no planting it falls back to the plain generic link. */
export function buildInviteLink(planting?: Planting): string {
  const base = `${window.location.origin}${window.location.pathname}`
  if (!planting) return `${base}?invite=1`
  const { links, total } = chainForInvite(planting)
  return `${base}?invite=${encodeInvite(links, total)}`
}

/* ------------------------- arriving from a link ------------------------ */

export interface Arrival {
  inbox: InboxSeed[]
  /** The seed to show on the "receive" screen, or null when the person just opened the app. */
  focusId: number | null
}

export const hasInviteParam = () =>
  new URLSearchParams(window.location.search).has("invite")

function seedIdFor(token: string): number {
  let hash = 5381
  for (let i = 0; i < token.length; i++) hash = ((hash * 33) ^ token.charCodeAt(i)) >>> 0
  return hash + 2 // never collides with LEGACY_SEED_ID
}

/**
 * Pure: reads the URL and the saved inbox and works out what to show. It must stay
 * free of side effects because React may call it more than once.
 */
export function resolveArrival(
  saved: InboxSeed[],
  consumed: string[],
  today: string,
): Arrival {
  const params = new URLSearchParams(window.location.search)
  if (!params.has("invite")) return { inbox: saved, focusId: null }
  const token = params.get("invite") ?? ""
  const decoded = decodeInvite(token)

  if (!decoded) {
    // Old-style link without a chain: behave as before.
    if (saved.length === 0) {
      return { inbox: [{ id: LEGACY_SEED_ID, date: today }], focusId: LEGACY_SEED_ID }
    }
    return { inbox: saved, focusId: saved[0].id }
  }

  const existing = saved.find((seed) => seed.token === token)
  if (existing) return { inbox: saved, focusId: existing.id }
  if (consumed.includes(token)) return { inbox: saved, focusId: null }

  const seed: InboxSeed = {
    id: seedIdFor(token),
    date: today,
    token,
    chain: decoded.chain,
    total: decoded.total,
  }
  return { inbox: [seed, ...saved], focusId: seed.id }
}
