/**
 * Minimal Swiss editorial SVG visualization for the Diabetes Prediction System
 * project modal. Mirrors the Warm Alabaster (#F4F3EF) + Soft Putty (#EAE8E2) +
 * Carbon (#111111) + International Vermilion (#D94E28) architectural palette.
 */
export default function DiabetesPreview({ className = '' }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#EAE8E2] ${className}`}
      role="img"
      aria-label="Minimal architectural visualization of calibrated concentric diagnostic rings and a predictive probability curve"
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full block"
      >
        <defs>
          <radialGradient id="dp-bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#F4F3EF" />
            <stop offset="100%" stopColor="#E4E1D9" />
          </radialGradient>

          <linearGradient id="dp-curve-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D94E28" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#D94E28" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="800" height="500" fill="url(#dp-bg)" />

        <g stroke="#111111" strokeOpacity="0.1" strokeWidth="0.75">
          <line x1="0" y1="250" x2="800" y2="250" />
          <line x1="400" y1="0" x2="400" y2="500" />
          <line x1="160" y1="0" x2="160" y2="500" strokeDasharray="3 9" />
          <line x1="640" y1="0" x2="640" y2="500" strokeDasharray="3 9" />
          <line x1="0" y1="130" x2="800" y2="130" strokeDasharray="3 9" />
          <line x1="0" y1="370" x2="800" y2="370" strokeDasharray="3 9" />
        </g>

        <g fill="none" transform="translate(400 250)">
          <circle r="192" stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
          <circle r="168" stroke="#111111" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle r="142" stroke="#111111" strokeOpacity="0.28" strokeWidth="1.5" />
          <circle r="112" stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
          <circle r="86" stroke="#D94E28" strokeOpacity="0.45" strokeWidth="1.2" />

          <ellipse
            rx="162"
            ry="66"
            transform="rotate(-14)"
            stroke="#D94E28"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <ellipse
            rx="148"
            ry="48"
            transform="rotate(20)"
            stroke="#666560"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />

          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180
            const isMajor = i % 3 === 0
            const r1 = isMajor ? 156 : 161
            const r2 = 166
            return (
              <line
                key={i}
                x1={(Math.cos(angle) * r1).toFixed(2)}
                y1={(Math.sin(angle) * r1).toFixed(2)}
                x2={(Math.cos(angle) * r2).toFixed(2)}
                y2={(Math.sin(angle) * r2).toFixed(2)}
                stroke={isMajor ? '#D94E28' : '#111111'}
                strokeOpacity={isMajor ? '0.65' : '0.25'}
                strokeWidth={isMajor ? '1.1' : '0.75'}
              />
            )
          })}
        </g>

        <circle cx="400" cy="250" r="64" fill="#F4F3EF" stroke="#111111" strokeOpacity="0.25" strokeWidth="1.2" />
        <circle
          cx="400"
          cy="250"
          r="52"
          fill="none"
          stroke="#D94E28"
          strokeOpacity="0.35"
          strokeWidth="0.9"
          strokeDasharray="2 5"
        />

        <path
          d="M 70 328 C 165 328, 225 322, 285 280 C 338 242, 360 156, 412 156 C 464 156, 488 228, 535 208 C 585 186, 610 150, 665 150 L 730 150 L 730 340 L 70 340 Z"
          fill="url(#dp-curve-fill)"
        />
        <path
          d="M 70 328 C 165 328, 225 322, 285 280 C 338 242, 360 156, 412 156 C 464 156, 488 228, 535 208 C 585 186, 610 150, 665 150 L 730 150"
          fill="none"
          stroke="#D94E28"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <path
          d="M 70 338 C 180 336, 260 318, 345 270 C 420 228, 495 256, 565 244 C 635 232, 680 210, 730 205"
          fill="none"
          stroke="#666560"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 5"
        />

        <g>
          <circle cx="285" cy="280" r="3.5" fill="#F4F3EF" stroke="#D94E28" strokeWidth="1.5" />
          <circle cx="412" cy="156" r="5" fill="#F4F3EF" stroke="#D94E28" strokeWidth="1.75" />
          <circle cx="412" cy="156" r="2" fill="#D94E28" />
          <circle cx="535" cy="208" r="3.5" fill="#F4F3EF" stroke="#D94E28" strokeWidth="1.5" />
          <circle cx="665" cy="150" r="3.5" fill="#F4F3EF" stroke="#D94E28" strokeWidth="1.5" />
        </g>

        <line
          x1="412"
          y1="164"
          x2="412"
          y2="340"
          stroke="#D94E28"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      </svg>
    </div>
  )
}
