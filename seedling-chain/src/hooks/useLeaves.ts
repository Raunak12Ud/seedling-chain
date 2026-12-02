import { useRef, useState } from "react"
import type { Leaf } from "../types"

const COLORS = ["#7bb661", "#5f9f52", "#8fcf7e", "#a8c968", "#4e8f55"]

/** Falling-leaf particles spawned from the bottom of a pressed element. */
export function useLeaves() {
  const [leaves, setLeaves] = useState<Leaf[]>([])
  const leafId = useRef(0)

  const spawnLeaves = (rect: DOMRect) => {
    const count = Math.random() < 0.5 ? 1 : 2
    const fresh: Leaf[] = Array.from({ length: count }).map(() => ({
      id: ++leafId.current,
      x: rect.left + rect.width * (0.15 + Math.random() * 0.7),
      y: rect.top + rect.height * 0.8,
      dx: (Math.random() - 0.5) * 90,
      dy: 110 + Math.random() * 90,
      rot: (Math.random() - 0.5) * 480,
      dur: 1.8 + Math.random() * 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))
    setLeaves((current) => [...current, ...fresh])
    window.setTimeout(
      () =>
        setLeaves((current) =>
          current.filter((leaf) => !fresh.some((item) => item.id === leaf.id)),
        ),
      3200,
    )
  }

  return { leaves, spawnLeaves }
}
