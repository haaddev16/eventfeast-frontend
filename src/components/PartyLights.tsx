'use client'

import { useEffect, useState } from 'react'

const COLORS = [
  '#D4A93E',
  '#FF6B6B',
  '#4ECDC4',
  '#FFE66D',
  '#C77DFF',
  '#FF9F1C',
  '#F72585',
  '#90E0EF',
  '#7BF1A8',
  '#FF4D6D',
  '#4361EE',
  '#F4A261',
]

function wireBulbs(count: number, yBase: number, sag: number, delay = 0) {
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1)
    return {
      x: Number((3 + t * 94).toFixed(2)),
      y: Number((yBase + Math.sin(t * Math.PI) * sag).toFixed(2)),
      color: COLORS[i % COLORS.length],
      delay: `${(i * 0.11 + delay).toFixed(2)}s`,
      size: i % 4 === 0 ? 11 : 8,
    }
  })
}

const ROW_A = wireBulbs(20, 10, 16, 0)
const ROW_B = wireBulbs(16, 28, 12, 0.35)
const BOKEH = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 17 + 5) % 96}%`,
  top: `${18 + ((i * 23) % 72)}%`,
  color: COLORS[i % COLORS.length],
  delay: `${(i * 0.16).toFixed(2)}s`,
  size: 10 + (i % 6) * 7,
}))

interface PartyLightsProps {
  on: boolean
}

export default function PartyLights({ on }: PartyLightsProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  if (!on || !mounted) return null

  const pathA = `M ${ROW_A.map(b => `${b.x},${b.y}`).join(' ')}`
  const pathB = `M ${ROW_B.map(b => `${b.x},${b.y}`).join(' ')}`

  return (
    <div className="party-lights" aria-hidden="true">
      <div className="party-wash" />
      <div className="party-strings">
        <svg className="party-wires" viewBox="0 0 100 48" preserveAspectRatio="none">
          <path d={pathA} fill="none" stroke="rgba(212,169,62,0.4)" strokeWidth="0.35" />
          <path d={pathB} fill="none" stroke="rgba(212,169,62,0.3)" strokeWidth="0.3" />
        </svg>
        {ROW_A.concat(ROW_B).map((b, i) => (
          <span
            key={`bulb-${i}`}
            className="party-bulb"
            style={{
              left: `${b.x}%`,
              top: `${(b.y / 48) * 100}%`,
              width: b.size,
              height: b.size,
              background: b.color,
              boxShadow: `0 0 10px ${b.color}, 0 0 22px ${b.color}`,
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>
      {BOKEH.map((orb, i) => (
        <span
          key={`bokeh-${i}`}
          className="party-bokeh"
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            background: orb.color,
            animationDelay: orb.delay,
          }}
        />
      ))}
    </div>
  )
}
