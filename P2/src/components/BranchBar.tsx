import { Icon } from "./ui/Icon"
import type { BranchNotice } from "../types"

const branchLeaves = [
  { x: 30, y: 30, r: 180 },
  { x: 76, y: 42, r: 140 },
  { x: 164, y: 11, r: -40 },
  { x: 218, y: 45, r: 150 },
  { x: 306, y: 15, r: -30 },
  { x: 340, y: 24, r: -60 },
]

export function BranchBar({
  notice,
  onClose,
}: {
  notice: BranchNotice
  onClose: () => void
}) {
  return (
    <div
      className={`branch-notice bn-${notice.kind}`}
      role="status"
      aria-live="polite"
    >
      <svg
        className="bn-branch"
        viewBox="0 0 360 54"
        preserveAspectRatio="xMaxYMid meet"
        aria-hidden="true"
      >
        <path
          className="bn-stem"
          pathLength={1}
          d="M6 30C20 36 20 42 70 32C120 22 160 22 210 30C260 38 300 26 352 30"
        />
        <g className="bn-twigs">
          <path className="bn-twig" d="M290 29q6-10 16-14" />
          <path className="bn-twig" d="M230 31q-4 10-12 14" />
          <path className="bn-twig" d="M150 27q4-12 14-16" />
          <path className="bn-twig" d="M90 30q-6 10-14 12" />
        </g>
        {branchLeaves.map((leaf, index) => (
          <g
            key={index}
            transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r})`}
          >
            <path
              className={`bn-leaf l${index % 3}`}
              style={{
                animationDelay: `${(0.25 + ((leaf.x - 6) / 346) * 0.8).toFixed(2)}s`,
              }}
              d="M0 0C4-7 12-7 16 0C12 7 4 7 0 0Z"
            />
          </g>
        ))}
        {notice.kind === "sent" ? (
          <>
            <g transform="translate(312 12)">
              <circle className="bn-bloom" r="3.4" fill="#f4a8c0" />
              <circle className="bn-bloom" r="1.3" fill="#fff2a8" />
            </g>
            <g transform="translate(160 8)">
              <circle className="bn-bloom" r="3.4" fill="#f4a8c0" />
              <circle className="bn-bloom" r="1.3" fill="#fff2a8" />
            </g>
          </>
        ) : (
          <g transform="translate(250 30)">
            <path
              className="bn-fall"
              d="M0 0C4-7 12-7 16 0C12 7 4 7 0 0Z"
            />
          </g>
        )}
      </svg>
      <div className="bn-body">
        <div className="bn-text">
          <strong>{notice.title}</strong>
          <span>{notice.text}</span>
        </div>
        <button
          className="bn-close"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          <Icon name="close" size={15} />
        </button>
      </div>
    </div>
  )
}
