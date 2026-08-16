'use client'

export default function PlanStepper({
  totalEvents,
  eventIndex,
  darkMode,
  mutedColor,
  borderColor,
  onAddEvent,
}: {
  totalEvents: number
  eventIndex: number
  darkMode: boolean
  mutedColor: string
  borderColor: string
  onAddEvent?: () => void
}) {
  return (
    <div className="mb-8 animate-fade-up">
      <div className="flex items-center gap-2 mb-3">
        {Array.from({ length: totalEvents }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
              style={{
                background: i === eventIndex ? '#7A1F2B' : i < eventIndex ? '#D4A93E' : (darkMode ? 'rgba(255,255,255,0.08)' : '#EDE4D2'),
                color: i <= eventIndex ? 'white' : mutedColor,
              }}
            >
              {i < eventIndex ? '✓' : i + 1}
            </div>
            {i < totalEvents - 1 && (
              <div className="h-0.5 w-6 rounded" style={{ background: i < eventIndex ? '#D4A93E' : borderColor }} />
            )}
          </div>
        ))}
        {onAddEvent && (
          <button
            onClick={onAddEvent}
            className="ml-2 text-xs font-semibold px-3 py-1 rounded-full border transition-colors"
            style={{ borderColor: '#D4A93E', color: '#D4A93E' }}
          >
            + Add Event
          </button>
        )}
      </div>
      <p className="text-sm font-medium" style={{ color: mutedColor }}>
        Event {eventIndex + 1} of {totalEvents}
      </p>
    </div>
  )
}
