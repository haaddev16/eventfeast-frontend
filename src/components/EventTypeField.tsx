'use client'

export default function EventTypeField({
  types,
  eventType,
  customType,
  onType,
  onCustom,
  inputBg,
  textColor,
  mutedColor,
  borderColor,
}: {
  types: string[]
  eventType: string
  customType: string
  onType: (type: string) => void
  onCustom: (value: string) => void
  inputBg: string
  textColor: string
  mutedColor: string
  borderColor: string
}) {
  return (
    <div className="mb-6">
      <label className="block text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: mutedColor }}>
        Event Type
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => onType(type)}
            className="py-2.5 px-3 rounded-xl border text-xs font-medium transition-all text-center"
            style={{
              background: eventType === type ? '#7A1F2B' : inputBg,
              borderColor: eventType === type ? '#7A1F2B' : borderColor,
              color: eventType === type ? 'white' : textColor,
              boxShadow: eventType === type ? '0 4px 14px rgba(122,31,43,0.25)' : undefined,
            }}
          >
            {type}
          </button>
        ))}
      </div>
      {eventType === 'Other' && (
        <div className="mt-3">
          <input
            type="text"
            placeholder="Describe your event (e.g., Engagement Party)"
            value={customType}
            onChange={(e) => onCustom(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border text-sm gold-focus"
            style={{ background: inputBg, borderColor, color: textColor }}
          />
        </div>
      )}
    </div>
  )
}
