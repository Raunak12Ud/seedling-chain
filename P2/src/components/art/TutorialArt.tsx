

export function TutorialArt({ step }: { step: number }) {
  return (
    <svg className="tour-art" viewBox="0 0 240 150" aria-hidden="true">
      <circle cx="120" cy="78" r="64" fill="#eaf4e4" />
      {step === 0 && (
        <>
          <circle cx="82" cy="70" r="14" fill="#f5c9a6" />
          <path d="M60 118c0-16 10-26 22-26s22 10 22 26Z" fill="#6aa66f" />
          <circle cx="158" cy="70" r="14" fill="#e8b48a" />
          <path d="M136 118c0-16 10-26 22-26s22 10 22 26Z" fill="#e7a3b4" />
          <path
            d="M120 56c-6-10-20-4-14 6c3 5 10 9 14 12c4-3 11-7 14-12c6-10-8-16-14-6Z"
            fill="#e5707e"
          />
          <path d="M92 36l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#f2c94c" />
          <path d="M152 30l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6Z" fill="#f2c94c" />
        </>
      )}
      {step === 1 && (
        <>
          <circle cx="58" cy="38" r="12" fill="#ffd25a" />
          <path d="M70 124c8-20 30-28 50-28s42 8 50 28Z" fill="#8a643f" />
          <path
            d="M120 98V66"
            stroke="#5f9f52"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M120 76C104 76 94 66 92 56c14-2 26 6 28 20Z" fill="#7bb661" />
          <path d="M120 68C136 68 146 58 148 48c-14-2-26 6-28 20Z" fill="#5f9f52" />
          <path d="M176 36c-5 8-5 12 0 12s5-4 0-12Z" fill="#8cc8e8" />
          <path d="M190 52c-4 7-4 10 0 10s4-3 0-10Z" fill="#8cc8e8" />
        </>
      )}
      {step === 2 && (
        <>
          <rect x="70" y="58" width="100" height="64" rx="8" fill="#fff" stroke="#7fa874" strokeWidth="2.5" />
          <path d="M72 62l48 36l48-36" fill="none" stroke="#7fa874" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="120" cy="98" r="11" fill="#e7a3b4" />
          <path d="M115 102c1-7 6-10 11-10c0 6-4 10-11 10Z" fill="#fff" />
          <circle cx="98" cy="38" r="7" fill="#8fcf7e" />
          <circle cx="120" cy="30" r="7" fill="#8fcf7e" />
          <circle cx="142" cy="38" r="7" fill="#8fcf7e" />
        </>
      )}
      {step === 4 && (
        <>
          <rect x="44" y="64" width="152" height="46" rx="14" fill="#fff" stroke="#cfdccb" strokeWidth="2.5" />
          {[62, 91, 149, 178].map((x) => (
            <circle key={x} cx={x} cy="87" r="7" fill="#d5e2d0" />
          ))}
          <circle cx="120" cy="87" r="15" fill="#3c8d5a" />
          <rect x="111" y="81" width="18" height="12" rx="2.5" fill="#fff" />
          <path d="m111.5 82 8.5 6.5 8.5-6.5" fill="none" stroke="#3c8d5a" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M120 58c-3-8 0-14 6-17c2 7 0 13-6 17Z" fill="#8fcf7e" />
          <text x="120" y="130" textAnchor="middle" fontSize="12" fontWeight="600" fill="#5d6a60">
            Messages
          </text>
        </>
      )}
      {step === 3 && (
        <>
          <path d="M62 110H178" stroke="#b9c9b2" strokeWidth="2" strokeDasharray="4 5" />
          <path d="M44 124c4-10 14-14 22-14s18 4 22 14Z" fill="#8a643f" />
          <path d="M66 110V96" stroke="#5f9f52" strokeWidth="3" strokeLinecap="round" />
          <path d="M66 100c-8 0-12-5-13-10c7-1 13 3 13 10Z" fill="#7bb661" />
          <path d="M98 126c6-14 14-18 22-18s18 4 22 18Z" fill="#8a643f" />
          <path d="M120 108V84" stroke="#5f9f52" strokeWidth="4" strokeLinecap="round" />
          <path d="M120 92c-12 0-18-7-19-14c10-2 19 4 19 14Z" fill="#7bb661" />
          <path d="M120 86c12 0 18-7 19-14c-10-2-19 4-19 14Z" fill="#5f9f52" />
          <g opacity=".4">
            <path d="M152 124c4-10 14-14 22-14s18 4 22 14Z" fill="none" stroke="#8a643f" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M174 110V98" stroke="#5f9f52" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 3" />
          </g>
        </>
      )}
    </svg>
  )
}
