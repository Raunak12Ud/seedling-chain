import type { CSSProperties } from "react"
import type { Leaf } from "../../types"

export function LeafLayer({ leaves }: { leaves: Leaf[] }) {
  return (
    <div className="leaf-layer" aria-hidden="true">
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className="leaf"
          style={
            {
              left: leaf.x,
              top: leaf.y,
              "--dx": `${leaf.dx}px`,
              "--dy": `${leaf.dy}px`,
              "--rot": `${leaf.rot}deg`,
              "--dur": `${leaf.dur}s`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 20 20" width="20" height="20">
            <path d="M10 2C5 3 2 8 3 14c6 0 12-4 12-11-2-1-4-1-5-1Z" fill={leaf.color} />
            <path d="M3 17 11 7" stroke="#2e6a37" strokeWidth="1" opacity=".5" />
          </svg>
        </span>
      ))}
    </div>
  )
}
