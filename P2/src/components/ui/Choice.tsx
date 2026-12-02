export function Choice({
  options,
  value,
  onChange,
}: {
  options: string[]
  value: string | undefined
  onChange: (value: string) => void
}) {
  return (
    <div className="tag-list">
      {options.map((option) => (
        <button
          key={option}
          className={`tag ${value === option ? "tag-selected" : ""}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
