'use client'

export default function PaisleyMandala({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`paisley-mandala ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="92" stroke="#D4A93E" strokeWidth="0.6" opacity="0.35" />
      <circle cx="100" cy="100" r="70" stroke="#D4A93E" strokeWidth="0.5" opacity="0.28" strokeDasharray="4 6" />
      <circle cx="100" cy="100" r="48" stroke="#7A1F2B" strokeWidth="0.5" opacity="0.2" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d="M100 18c8 18 8 32 0 48-8-16-8-30 0-48z"
          stroke="#D4A93E"
          strokeWidth="1"
          opacity="0.45"
          transform={`rotate(${i * 45} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="6" fill="#D4A93E" opacity="0.55" />
    </svg>
  )
}
