import type { Season } from "../../types"

const FLAKE =
  "M12.00 2.00L12.00 22.00M3.34 7.00L20.66 17.00M3.34 17.00L20.66 7.00M14.60 3.40L12.00 6.00L9.40 3.40M5.85 5.45L6.80 9.00L3.25 9.95M3.25 14.05L6.80 15.00L5.85 18.55M9.40 20.60L12.00 18.00L14.60 20.60M18.15 18.55L17.20 15.00L20.75 14.05M20.75 9.95L17.20 9.00L18.15 5.45"

export function SeasonLayer({ season }: { season: Season }) {
  const count =
    season === "winter"
      ? 22
      : season === "summer"
        ? 10
        : season === "autumn" || season === "spring"
          ? 12
          : 0
  const bits = Array.from({ length: count }).map((_, i) => ({
    key: i,
    left: (i * 37 + 11) % 100,
    top: (i * 29 + 7) % 70,
    delay: -((i * 53) % 19),
    dur:
      season === "winter"
        ? 9 + ((i * 7) % 8)
        : season === "autumn"
          ? 11 + ((i * 5) % 9)
          : 12 + ((i * 7) % 8),
    size:
      season === "winter"
        ? 10 + (i % 3) * 4
        : season === "summer"
          ? 14 + (i % 3) * 3
          : season === "autumn"
          ? 14 + (i % 3) * 4
          : 9 + (i % 3) * 3,
    tone: i % 4,
  }))
  return (
    <div className="season-layer" aria-hidden="true">
      {season === "autumn" && (
        <>
          <span className="wind-line" style={{ top: "22%" }} />
          <span className="wind-line" style={{ top: "47%" }} />
          <span className="wind-line" style={{ top: "72%" }} />
        </>
      )}
      {bits.map((bit) => (
        <span
          key={bit.key}
          className={`sp sp-${season} t${bit.tone}`}
          style={{
            left: season === "autumn" ? undefined : `${bit.left}%`,
            top: season === "autumn" ? `${bit.top}%` : undefined,
            width: bit.size,
            height: bit.size,
            animationDelay: `${bit.delay}s`,
            animationDuration: `${bit.dur}s`,
          }}
        >
          {season === "winter" && (
            <svg viewBox="0 0 24 24">
              <path d={FLAKE} />
            </svg>
          )}
        </span>
      ))}
    </div>
  )
}
