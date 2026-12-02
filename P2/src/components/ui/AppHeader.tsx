import type { ReactNode } from "react"
import { Icon } from "./Icon"

export function AppHeader({
  onBack,
  onLogo,
  right,
}: {
  onBack?: () => void
  onLogo: () => void
  right?: ReactNode
}) {
  return (
    <header className="app-header">
      <div className="header-side">
        {onBack ? (
          <button className="icon-button" onClick={onBack} aria-label="Go back">
            <Icon name="arrow-left" />
          </button>
        ) : (
          <button className="wordmark" onClick={onLogo}>
            <span className="mark">
              <Icon name="sprout" size={17} />
            </span>
            Seedling
          </button>
        )}
      </div>
      <div className="header-side header-right">{right}</div>
    </header>
  )
}
