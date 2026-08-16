'use client'

interface DholWalaProps {
  side: 'left' | 'right'
}

export default function DholWala({ side }: DholWalaProps) {
  return (
    <div
      className={`dhol-stage dhol-stage-${side}`}
      aria-hidden="true"
    >
      <span className="dhol-note dhol-note-1">♪</span>
      <span className="dhol-note dhol-note-2">♫</span>
      <span className="dhol-note dhol-note-3">♬</span>
      <svg viewBox="0 0 200 340" className="dhol-svg" fill="none">
        <ellipse className="dhol-shadow" cx="100" cy="322" rx="58" ry="10" fill="rgba(122,31,43,0.18)" />

        <g className="dhol-figure">
          <ellipse className="dhol-ring" cx="102" cy="198" rx="62" ry="22" stroke="#D4A93E" strokeWidth="1.4" opacity="0.35" />
          <ellipse className="dhol-ring dhol-ring-delay" cx="102" cy="198" rx="62" ry="22" stroke="#D4A93E" strokeWidth="1.2" opacity="0.25" />

          <path d="M72 248c4 28 10 46 28 52 18-6 24-24 28-52" fill="#5C1520" />
          <ellipse cx="84" cy="302" rx="16" ry="7" fill="#3A1218" />
          <ellipse cx="116" cy="302" rx="16" ry="7" fill="#3A1218" />

          <rect x="78" y="148" width="44" height="108" rx="18" fill="#7A1F2B" />
          <path d="M78 168h44" stroke="#D4A93E" strokeWidth="3" />
          <path d="M86 188c10 8 18 8 28 0" stroke="#E8C86A" strokeWidth="2" strokeLinecap="round" />

          <g className="dhol-drum">
            <ellipse cx="102" cy="198" rx="54" ry="28" fill="#6B3A1A" />
            <ellipse cx="102" cy="198" rx="48" ry="22" fill="#8B5424" />
            <ellipse cx="58" cy="198" rx="10" ry="22" fill="#F4E2B8" stroke="#D4A93E" strokeWidth="2" />
            <ellipse cx="146" cy="198" rx="10" ry="22" fill="#F4E2B8" stroke="#D4A93E" strokeWidth="2" />
            <path d="M64 186c24-10 48-10 72 0" stroke="#D4A93E" strokeWidth="1.6" opacity="0.7" />
            <path d="M64 210c24 10 48 10 72 0" stroke="#C48A2A" strokeWidth="1.4" opacity="0.55" />
            <path d="M70 178l8 40M86 174l6 48M102 172v52M118 174l-6 48M134 178l-8 40" stroke="#F6E2B0" strokeWidth="1" opacity="0.45" />
          </g>

          <g className="dhol-arm-left">
            <path d="M82 158c-22 10-34 28-36 42" stroke="#E2B48A" strokeWidth="9" strokeLinecap="round" />
            <g className="dhol-stick-left">
              <rect x="38" y="188" width="6" height="42" rx="3" fill="#4A2A12" transform="rotate(-18 41 209)" />
              <circle cx="36" cy="228" r="5" fill="#D4A93E" />
            </g>
          </g>
          <g className="dhol-arm-right">
            <path d="M118 158c22 10 34 28 36 42" stroke="#E2B48A" strokeWidth="9" strokeLinecap="round" />
            <g className="dhol-stick-right">
              <rect x="156" y="188" width="6" height="42" rx="3" fill="#4A2A12" transform="rotate(18 159 209)" />
              <circle cx="164" cy="228" r="5" fill="#D4A93E" />
            </g>
          </g>

          <circle cx="100" cy="96" r="28" fill="#E8C4A0" />
          <path d="M86 108c6 8 22 8 28 0" stroke="#3A1A12" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="90" cy="94" rx="3" ry="4" fill="#2A1210" />
          <ellipse cx="110" cy="94" rx="3" ry="4" fill="#2A1210" />
          <path d="M96 102c3 3 6 3 9 0" stroke="#C47A6A" strokeWidth="1.4" strokeLinecap="round" />

          <g className="dhol-turban">
            <ellipse cx="100" cy="72" rx="34" ry="22" fill="#7A1F2B" />
            <ellipse cx="100" cy="64" rx="28" ry="14" fill="#9B3040" />
            <path d="M70 74c20-10 40-10 60 0" stroke="#D4A93E" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="128" cy="62" r="6" fill="#D4A93E" />
            <path d="M128 56c8-10 14-8 16-2" stroke="#D4A93E" strokeWidth="2" strokeLinecap="round" />
          </g>

          <path d="M78 124c-8 8-10 18-8 24" stroke="#E2B48A" strokeWidth="8" strokeLinecap="round" />
          <path d="M122 124c8 8 10 18 8 24" stroke="#E2B48A" strokeWidth="8" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
