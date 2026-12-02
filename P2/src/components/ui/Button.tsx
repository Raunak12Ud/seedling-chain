import type { ReactNode } from "react"

export function Button({
  children,
  variant = "primary",
  onClick,
  disabled,
}: {
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost"
  onClick?: () => void
  disabled?: boolean
}) {
  return (
    <button
      className={`button button-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
