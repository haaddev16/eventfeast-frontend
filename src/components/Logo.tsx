'use client'

import { useId } from 'react'

type LogoSize = 'sm' | 'md' | 'lg' | 'xl'
type LogoVariant = 'onLight' | 'onDark'

interface LogoProps {
  variant?: LogoVariant
  size?: LogoSize
  wordmark?: boolean
  animated?: boolean
  stacked?: boolean
}

const MARK: Record<LogoSize, number> = { sm: 32, md: 40, lg: 72, xl: 88 }
const TYPE: Record<LogoSize, string> = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-3xl',
  xl: 'text-4xl',
}

const LOGO_RAYS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180
  return {
    x1: (40 + Math.cos(a) * 36.2).toFixed(2),
    y1: (40 + Math.sin(a) * 36.2).toFixed(2),
    x2: (40 + Math.cos(a) * 39.4).toFixed(2),
    y2: (40 + Math.sin(a) * 39.4).toFixed(2),
  }
})

export default function Logo({
  variant = 'onLight',
  size = 'md',
  wordmark = true,
  animated = true,
  stacked = false,
}: LogoProps) {
  const uid = useId().replace(/:/g, '')
  const gold = `gold-${uid}`
  const onDark = variant === 'onDark'
  const titleColor = onDark ? '#F8F1DC' : '#7A1F2B'
  const px = MARK[size]

  return (
    <span className={`logo-lockup ${stacked ? 'logo-stacked' : ''} ${animated ? 'logo-animated' : ''}`}>
      <svg
        width={px}
        height={px}
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
        className="logo-mark shrink-0"
      >
        <defs>
          <linearGradient id={gold} x1="12" y1="8" x2="70" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6E7B2" />
            <stop offset="42%" stopColor="#D4A93E" />
            <stop offset="100%" stopColor="#9A7218" />
          </linearGradient>
        </defs>

        {LOGO_RAYS.map((r, i) => (
          <line
            key={i}
            x1={r.x1}
            y1={r.y1}
            x2={r.x2}
            y2={r.y2}
            stroke={`url(#${gold})`}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}

        <circle cx="40" cy="40" r="33.5" className="logo-ring" stroke={`url(#${gold})`} strokeWidth="1.6" />
        <circle cx="40" cy="40" r="29.5" fill={onDark ? '#5C1520' : '#7A1F2B'} />
        <circle cx="40" cy="40" r="29.5" stroke={`url(#${gold})`} strokeWidth="0.7" opacity="0.55" />

        <path
          className="logo-flourish"
          d="M28 24c4-6 20-6 24 0"
          stroke={`url(#${gold})`}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M32 21.5c2.4-2.2 13.6-2.2 16 0"
          stroke={`url(#${gold})`}
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.7"
        />

        <path
          className="logo-letter"
          d="M27.5 29.2h25.2v3.2H31.4v5.6h18.6v3.1H31.4v8.2h22.1v3.2H27.5V29.2z"
          fill={`url(#${gold})`}
        />

        <ellipse cx="40" cy="55.2" rx="14.5" ry="4.6" stroke={`url(#${gold})`} strokeWidth="1.35" />
        <ellipse cx="40" cy="55.2" rx="8.2" ry="2.2" stroke={`url(#${gold})`} strokeWidth="0.85" opacity="0.75" />

        <path
          d="M40 8.2l1.15 2.4 2.55.22-1.95 1.62.58 2.5L40 13.6l-2.33 1.34.58-2.5-1.95-1.62 2.55-.22z"
          fill={`url(#${gold})`}
        />
      </svg>

      {wordmark && (
        <span className={`logo-word font-serif font-bold leading-none ${TYPE[size]}`} style={{ color: titleColor }}>
          Event<span className="logo-feast">Feast</span>
          {size === 'lg' || size === 'xl' ? (
            <span className="logo-tag">Catering Estimator</span>
          ) : null}
        </span>
      )}
    </span>
  )
}
