import type { ReactNode } from "react"
import { AppHeader } from "./AppHeader"

/** A full-height screen: header on top, screen content below. */
export function ScreenFrame({
  children,
  onLogo,
  onBack,
  onLongPress,
  onLongPressCancel,
}: {
  children: ReactNode
  onLogo: () => void
  onBack?: () => void
  /** Press-and-hold on the header (used on Home to reveal the facilitator panel). */
  onLongPress?: () => void
  onLongPressCancel?: () => void
}) {
  const header = <AppHeader onLogo={onLogo} onBack={onBack} />
  return (
    <div className="screen">
      {onLongPress ? (
        <div
          onPointerDown={onLongPress}
          onPointerUp={onLongPressCancel}
          onPointerLeave={onLongPressCancel}
        >
          {header}
        </div>
      ) : (
        header
      )}
      {children}
    </div>
  )
}
