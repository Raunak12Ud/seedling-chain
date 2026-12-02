import type { Screen } from "../../types"

export function SubNav({
  current,
  onGo,
}: {
  current: Screen
  onGo: (screen: Screen) => void
}) {
  const items: [Screen, string][] = [
    ["chain", "Chain"],
    ["plantings", "Plantings"],
    ["journal", "Journal"],
  ]
  return (
    <div className="subnav" role="tablist">
      {items.map(([id, label]) => (
        <button
          key={id}
          role="tab"
          aria-selected={current === id}
          className={`subnav-btn ${current === id ? "on" : ""}`}
          onClick={() => onGo(id)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
