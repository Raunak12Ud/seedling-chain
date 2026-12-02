import type { StudyData } from "../types"

const csvCell = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`

export function buildStudyCsv(study: StudyData, eventLog: string[]): string {
  const cols: [string, unknown][] = [
    ["participant_id", study.pid],
    ["consent", study.consent],
    ["age_range", study.bg.age],
    ["app_habits", study.bg.apps],
    ["plant_care", study.bg.plants],
  ]
  for (const n of [1, 2, 3]) {
    cols.push([`t${n}_time_s`, study.times[n]])
    cols.push([`t${n}_success`, study.success[n]])
    cols.push([`t${n}_missed_taps`, study.missed[n]])
    cols.push([`t${n}_ease_1to5`, study.ease[n]])
  }
  cols.push(["t2_pressure_1to5", study.pressure[2]])
  cols.push(["t3_pressure_1to5", study.pressure[3]])
  cols.push(["exit_invitation_sincere_1to5", study.exit.sincere])
  cols.push(["exit_planting_meaningful_1to5", study.exit.planting])
  cols.push(["exit_comments", study.exit.comments])
  cols.push(["event_log", eventLog.join(" | ")])
  return `${cols.map((c) => csvCell(c[0])).join(",")}\n${cols
    .map((c) => csvCell(c[1]))
    .join(",")}`
}

export function downloadCsv(csv: string, pid: string) {
  const blob = new Blob([csv], { type: "text/csv" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `seedling-${pid || "participant"}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
