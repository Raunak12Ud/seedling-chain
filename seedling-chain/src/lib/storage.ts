export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw) return JSON.parse(raw) as T
  } catch {
    /* storage can be unavailable */
  }
  return fallback
}

export function saveJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

/** Removes keys; returns false if storage is blocked. */
export function removeKeys(keys: string[]): boolean {
  try {
    for (const key of keys) window.localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

/** Writes raw JSON; returns false if storage is blocked. */
export function trySaveJSON(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
