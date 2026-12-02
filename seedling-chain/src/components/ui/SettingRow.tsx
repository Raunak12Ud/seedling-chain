export function SettingRow({
  title,
  detail,
  on,
  onToggle,
}: {
  title: string
  detail: string
  on: boolean
  onToggle: () => void
}) {
  return (
    <div className="settings-row">
      <div>
        <strong>{title}</strong>
        <small>{detail}</small>
      </div>
      <button
        className="switch"
        role="switch"
        aria-checked={on}
        aria-label={title}
        onClick={onToggle}
      />
    </div>
  )
}
