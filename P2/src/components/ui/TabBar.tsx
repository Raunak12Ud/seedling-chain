import type { IconName, Screen } from "../../types"
import { Icon } from "./Icon"

const TABS: [Screen, string, IconName, Screen[]][] = [
  ["home", "Home", "sprout", ["home"]],
  ["chain", "My Chain", "link", ["chain", "plantings", "journal"]],
  ["messages", "Messages", "mail", ["messages"]],
  ["learn", "Learn", "book", ["learn"]],
]

export function TabBar({
  current,
  onGo,
  onOpenSettings,
}: {
  current: Screen
  onGo: (screen: Screen) => void
  onOpenSettings: () => void
}) {
  return (
    <nav className="tab-bar" aria-label="Main">
      {TABS.map(([id, label, icon, group]) => (
        <button
          key={id}
          className={`tab ${group.includes(current) ? "active" : ""}`}
          aria-current={group.includes(current) ? "page" : undefined}
          onClick={() => onGo(id)}
        >
          <Icon name={icon} size={22} />
          {label}
        </button>
      ))}
      <button className="tab" onClick={onOpenSettings}>
        <Icon name="settings" size={22} />
        Settings
      </button>
    </nav>
  )
}
