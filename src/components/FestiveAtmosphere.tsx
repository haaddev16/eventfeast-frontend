'use client'

import { useEffect, useState } from 'react'

const PETALS = [
  { char: '🌸', left: '4%', delay: '0s', duration: '14s', size: 18 },
  { char: '✦', left: '12%', delay: '1.2s', duration: '11s', size: 12 },
  { char: '✨', left: '21%', delay: '2.8s', duration: '16s', size: 14 },
  { char: '💮', left: '33%', delay: '0.6s', duration: '13s', size: 16 },
  { char: '✶', left: '41%', delay: '3.4s', duration: '12s', size: 11 },
  { char: '🌸', left: '52%', delay: '1.8s', duration: '15s', size: 17 },
  { char: '✦', left: '61%', delay: '4.1s', duration: '10s', size: 13 },
  { char: '✨', left: '70%', delay: '0.3s', duration: '17s', size: 12 },
  { char: '💮', left: '78%', delay: '2.2s', duration: '13s', size: 15 },
  { char: '✶', left: '86%', delay: '3.7s', duration: '11s', size: 10 },
  { char: '🌸', left: '93%', delay: '1.1s', duration: '14s', size: 16 },
  { char: '✦', left: '27%', delay: '5s', duration: '12s', size: 11 },
]

interface FestiveAtmosphereProps {
  density?: 'full' | 'soft'
}

export default function FestiveAtmosphere({ density = 'full' }: FestiveAtmosphereProps) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(!reduce)
  }, [])

  if (!enabled) return null

  const items = density === 'soft' ? PETALS.slice(0, 7) : PETALS

  return (
    <div className="festive-layer" aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={`${p.char}-${i}`}
          className="festive-petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  )
}
