import type { ReactNode } from "react"
import type { IconName } from "../../types"

interface IconProps {
  name: IconName
  size?: number
}


export function Icon({ name, size = 20 }: IconProps) {
  const paths: Record<IconName, ReactNode> = {
    "arrow-left": <path d="m15 18-6-6 6-6" />,
    "arrow-right": (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    book: (
      <>
        <path d="M5 4h9a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4Z" />
        <path d="M5 16a4 4 0 0 1 4-4h9" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    "chevron-right": <path d="m9 18 6-6-6-6" />,
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    flower: (
      <>
        <circle cx="12" cy="12" r="2.25" />
        <path d="M12 9.7c-2.8-1.2-3.5-3-2.5-4.5.8-1.2 2.2-.6 2.5 1 .3-1.6 1.7-2.2 2.5-1 1 1.5.3 3.3-2.5 4.5ZM14.3 12c1.2-2.8 3-3.5 4.5-2.5 1.2.8.6 2.2-1 2.5 1.6.3 2.2 1.7 1 2.5-1.5 1-3.3.3-4.5-2.5ZM12 14.3c2.8 1.2 3.5 3 2.5 4.5-.8 1.2-2.2.6-2.5-1-.3 1.6-1.7 2.2-2.5 1-1-1.5-.3-3.3 2.5-4.5ZM9.7 12c-1.2 2.8-3 3.5-4.5 2.5-1.2-.8-.6-2.2 1-2.5-1.6-.3-2.2-1.7-1-2.5 1.5-1 3.3-.3 4.5 2.5Z" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m21 15-4.5-4.5L6 20" />
      </>
    ),
    leaf: (
      <>
        <path d="M19 4C10 4 5 8.5 5 14c0 3 2 5 5 5 5.5 0 9-6 9-15Z" />
        <path d="M5 20c1.5-5 5-8 10-11" />
      </>
    ),
    link: (
      <>
        <path d="M9 7H6a5 5 0 0 0 0 10h3" />
        <path d="M15 7h3a5 5 0 0 1 0 10h-3" />
        <path d="M8 12h8" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    settings: (
      <>
        <path d="M4 7h10" />
        <path d="M18 7h2" />
        <circle cx="16" cy="7" r="2" />
        <path d="M4 17h2" />
        <path d="M10 17h10" />
        <circle cx="8" cy="17" r="2" />
      </>
    ),
    sprout: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 14C8 14 5 11.5 5 7c4 0 7 2.5 7 7ZM12 11c0-4 2.5-6.5 7-6.5 0 4-2.5 6.5-7 6.5Z" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c1-4 4-6 7-6s6 2 7 6" />
      </>
    ),
    tree: (
      <>
        <path d="M12 22v-6" />
        <path d="M8 22h8" />
        <path d="M12 3 7 10h3l-4 6h12l-4-6h3l-5-7Z" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[name]}
    </svg>
  )
}
