export function Watermark() {
  const vein = {
    stroke: "#2e6a37",
    strokeWidth: 2,
    fill: "none",
    opacity: 0.5,
    strokeLinecap: "round" as const,
  }
  return (
    <div className="wm" aria-hidden="true">
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8cc66d" />
            <stop offset="1" stopColor="#3d7d45" />
          </linearGradient>
          <linearGradient id="wr" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9ad27a" />
            <stop offset="1" stopColor="#43864a" />
          </linearGradient>
          <linearGradient id="ws" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#78ae58" />
            <stop offset="1" stopColor="#4a7b3d" />
          </linearGradient>
          <radialGradient id="wsoil" cx=".5" cy=".3" r=".8">
            <stop offset="0" stopColor="#8a643f" />
            <stop offset="1" stopColor="#4a3322" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="354" rx="125" ry="14" fill="#2f3437" opacity=".25" />
        <path
          d="M88 348c8-36 54-56 112-56s104 20 112 56c-30 15-72 21-112 21s-82-6-112-21Z"
          fill="url(#wsoil)"
        />
        <circle cx="138" cy="332" r="5" fill="#a38a6c" />
        <circle cx="262" cy="336" r="4" fill="#8f785c" />
        <circle cx="226" cy="346" r="3" fill="#a38a6c" />
        <circle cx="168" cy="348" r="3.5" fill="#8f785c" />
        <g className="wm-sway">
          <path
            d="M200 304C198 270 206 236 200 196C196 176 200 160 204 148"
            fill="none"
            stroke="url(#ws)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <g className="wm-ll">
            <path d="M199 262C172 262 140 246 116 212C152 204 188 218 199 262Z" fill="url(#wl)" />
            <path d="M199 262Q158 240 120 214M166 242q-4-14-12-22M150 232q-10-4-22-4" {...vein} />
          </g>
          <g className="wm-rl">
            <path d="M201 236C232 236 266 220 288 188C254 180 218 192 201 236Z" fill="url(#wr)" />
            <path d="M201 236Q245 214 284 190M236 216q4-14 12-22M252 206q10-4 20-2" {...vein} />
          </g>
          <g className="wm-ll">
            <path d="M204 150C180 152 156 140 140 118C168 110 196 122 204 150Z" fill="url(#wl)" />
            <path d="M204 150Q172 138 144 120" {...vein} />
          </g>
          <g className="wm-rl">
            <path d="M204 150C230 148 254 134 268 110C240 104 212 118 204 150Z" fill="url(#wr)" />
            <path d="M204 150Q238 134 264 112" {...vein} />
          </g>
          <path d="M204 148c-5-14-1-26 6-33c7 9 6 23-6 33Z" fill="#a8d98a" />
          <ellipse className="wm-drop" cx="152" cy="124" rx="3.5" ry="5" fill="#fff" />
        </g>
      </svg>
    </div>
  )
}
