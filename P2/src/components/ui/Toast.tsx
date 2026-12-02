import { Icon } from "./Icon"

export function Toast({
  message,
  toastKey,
  onClose,
}: {
  message: string
  toastKey: number
  onClose: () => void
}) {
  if (!message) return null
  return (
    <div key={toastKey} className="toast-notification" role="status" aria-live="polite">
      <span className="toast-sprout">
        <Icon name="sprout" size={18} />
        <i className="toast-leaf l1" />
        <i className="toast-leaf l2" />
        <i className="toast-leaf l3" />
      </span>
      <span className="toast-text">{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss notification">
        <Icon name="close" size={15} />
      </button>
      <span className="toast-vine" aria-hidden="true">
        <i />
      </span>
    </div>
  )
}
