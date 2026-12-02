export function Scale({
  value,
  onChange,
  low,
  high,
}: {
  value: number | undefined
  onChange: (value: number) => void
  low: string
  high: string
}) {
  return (
    <div className="scale">
      <div className="scale-row">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className="scale-btn"
            aria-pressed={value === n}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="scale-labels">
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  )
}
