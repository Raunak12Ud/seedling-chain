import type { PlantKind } from "../../types"

export function kindFromTitle(title: string): PlantKind {
  const lower = title.toLowerCase()
  if (lower.includes("tree")) return "tree"
  if (lower.includes("cup")) return "seed"
  if (lower.includes("herb")) return "herb"
  if (lower.includes("cutting")) return "cutting"
  return "community"
}

export function PlantArt({ kind }: { kind: PlantKind }) {
  const bg = {
    tree: "#e3f1dc",
    seed: "#fdf3cf",
    herb: "#d8f1e6",
    cutting: "#fbe1ea",
    community: "#dcebf7",
  }[kind]
  return (
    <svg className="rt-img rt-art" viewBox="0 0 84 84" aria-hidden="true">
      <rect width="84" height="84" rx="14" fill={bg} />
      {kind === "tree" && (
        <>
          <rect x="38" y="48" width="8" height="22" rx="3" fill="#8a643f" />
          <circle cx="42" cy="38" r="18" fill="#6fae5a" />
          <circle cx="32" cy="44" r="11" fill="#7bb661" />
          <circle cx="53" cy="44" r="11" fill="#5f9f52" />
        </>
      )}
      {kind === "seed" && (
        <>
          <path d="M27 50h30l-4 20H31Z" fill="#d98e5f" />
          <rect x="25" y="46" width="34" height="6" rx="3" fill="#c97d4f" />
          <path d="M42 46V32" stroke="#5f9f52" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 36c-8 0-12-5-12-10c7-1 12 3 12 10Z" fill="#7bb661" />
          <path d="M42 32c8 0 12-5 12-10c-7-1-12 3-12 10Z" fill="#5f9f52" />
        </>
      )}
      {kind === "herb" && (
        <>
          <rect x="14" y="68" width="56" height="4" rx="2" fill="#c9b79a" />
          <path d="M30 52h24l-3 16H33Z" fill="#c9805a" />
          <path d="M42 52V40" stroke="#4e8f55" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="34" cy="42" rx="8" ry="5" transform="rotate(-30 34 42)" fill="#6fae5a" />
          <ellipse cx="50" cy="42" rx="8" ry="5" transform="rotate(30 50 42)" fill="#5f9f52" />
          <ellipse cx="42" cy="34" rx="6" ry="9" fill="#7bb661" />
        </>
      )}
      {kind === "cutting" && (
        <>
          <rect x="30" y="44" width="24" height="26" rx="6" fill="#cfe6f4" stroke="#9bc3dc" strokeWidth="2" />
          <path d="M42 58V30" stroke="#5f9f52" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 40c-8 0-11-5-11-9c7-1 11 3 11 9Z" fill="#7bb661" />
          <path d="M42 34c8 0 11-5 11-9c-7-1-11 3-11 9Z" fill="#5f9f52" />
          <path d="M42 58l-5 6M42 58l5 6M42 58v7" stroke="#e8d5b5" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {kind === "community" && (
        <>
          <path d="M10 66h64" stroke="#8a643f" strokeWidth="4" strokeLinecap="round" />
          {[22, 42, 62].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 66V${50 - (i % 2) * 4}`} stroke="#5f9f52" strokeWidth="2.6" strokeLinecap="round" />
              <path d={`M${x} ${58 - (i % 2) * 4}c-7 0-9-5-9-8c6-1 9 2 9 8Z`} fill="#7bb661" />
              <path d={`M${x} ${54 - (i % 2) * 4}c7 0 9-5 9-8c-6-1-9 2-9 8Z`} fill="#4e8f55" />
            </g>
          ))}
        </>
      )}
    </svg>
  )
}
