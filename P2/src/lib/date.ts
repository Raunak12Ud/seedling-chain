import type { Season } from "../types"

export function seasonFromDate(date: Date): Season {
  const month = date.getMonth()
  if (month >= 2 && month <= 4) return "spring"
  if (month >= 5 && month <= 7) return "summer"
  if (month >= 8 && month <= 10) return "autumn"
  return "winter"
}

export const todayLabel = () =>
  new Date().toLocaleDateString(undefined, { day: "numeric", month: "short" })
