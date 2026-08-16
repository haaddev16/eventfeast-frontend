'use client'

export default function GuestCountField({
  guestCount,
  onChange,
  inputBg,
  textColor,
  mutedColor,
  borderColor,
}: {
  guestCount: number
  onChange: (value: number) => void
  inputBg: string
  textColor: string
  mutedColor: string
  borderColor: string
}) {
  return (
    <>
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: mutedColor }}>
          Expected Guest Count
        </label>
        <div className="flex items-center gap-0 rounded-xl border overflow-hidden" style={{ borderColor }}>
          <button
            onClick={() => onChange(Math.max(1, guestCount - 10))}
            className="w-14 h-14 text-xl font-light flex items-center justify-center flex-shrink-0"
            style={{ background: inputBg, color: '#7A1F2B', borderRight: `1px solid ${borderColor}` }}
          >
            −
          </button>
          <input
            type="number"
            value={guestCount}
            onChange={(e) => onChange(Math.max(1, parseInt(e.target.value) || 1))}
            className="flex-1 text-center text-2xl font-bold py-3 border-none outline-none"
            style={{ background: 'transparent', color: textColor }}
          />
          <button
            onClick={() => onChange(guestCount + 10)}
            className="w-14 h-14 text-xl font-light flex items-center justify-center flex-shrink-0"
            style={{ background: inputBg, color: '#7A1F2B', borderLeft: `1px solid ${borderColor}` }}
          >
            +
          </button>
        </div>
        <p className="text-xs mt-2" style={{ color: mutedColor }}>
          Tip: For weddings, add 10–20% extra buffer for unexpected guests
        </p>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-xs font-medium" style={{ color: mutedColor }}>Quick set:</span>
        {[50, 100, 150, 200, 300, 500].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className="text-xs px-3 py-1.5 rounded-full border transition-all"
            style={{
              borderColor: guestCount === n ? '#D4A93E' : borderColor,
              background: guestCount === n ? 'rgba(212,169,62,0.12)' : 'transparent',
              color: guestCount === n ? '#D4A93E' : mutedColor,
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </>
  )
}
