'use client'

export default function EventDateField({
  eventDate,
  onChange,
  darkMode,
  inputBg,
  textColor,
  mutedColor,
  borderColor,
}: {
  eventDate: string
  onChange: (value: string) => void
  darkMode: boolean
  inputBg: string
  textColor: string
  mutedColor: string
  borderColor: string
}) {
  return (
    <div className="mb-6">
      <label className="block text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: mutedColor }}>
        Event Date
      </label>
      <input
        type="date"
        value={eventDate}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border text-sm gold-focus"
        style={{
          background: inputBg,
          borderColor,
          color: textColor,
          colorScheme: darkMode ? 'dark' : 'light',
        }}
      />
    </div>
  )
}
