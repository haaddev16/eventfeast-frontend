'use client'

import { EVENT_TIME_SLOTS, formatEventTimeRange } from '@/lib/dates'

export default function EventTimeSlots({
  start,
  end,
  onChange,
  inputBg,
  textColor,
  mutedColor,
  borderColor,
}: {
  start: string
  end: string
  onChange: (start: string, end: string) => void
  inputBg: string
  textColor: string
  mutedColor: string
  borderColor: string
}) {
  return (
    <div className="mb-6">
      <label className="block text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: mutedColor }}>
        Event Timing
      </label>
      <p className="text-xs mb-3" style={{ color: mutedColor }}>
        Each event is 4 hours. Pick the slot that suits your guests.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {EVENT_TIME_SLOTS.map((slot) => {
          const selected = start === slot.start && end === slot.end
          return (
            <button
              key={`${slot.start}-${slot.end}`}
              type="button"
              onClick={() => onChange(slot.start, slot.end)}
              className="py-2.5 px-3 rounded-xl border text-xs font-medium transition-all text-center"
              style={{
                background: selected ? '#7A1F2B' : inputBg,
                borderColor: selected ? '#7A1F2B' : borderColor,
                color: selected ? 'white' : textColor,
                boxShadow: selected ? '0 4px 14px rgba(122,31,43,0.25)' : undefined,
              }}
            >
              {formatEventTimeRange(slot.start, slot.end)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
