'use client'

export default function OrnamentDivider() {
  return (
    <div className="ornament-wrap" aria-hidden="true">
      <svg viewBox="0 0 320 28" className="ornament-svg">
        <path
          className="ornament-path"
          d="M8 14h92c8 0 12-8 20-8s12 8 20 8h20l4-6 4 12 4-12 4 6h20c8 0 12-8 20-8s12 8 20 8h92"
          fill="none"
          stroke="#D4A93E"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="160" cy="14" r="3.2" fill="#D4A93E" />
      </svg>
    </div>
  )
}
