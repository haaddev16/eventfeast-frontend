'use client'

const ITEMS = [
  'Mehndi',
  'Baraat',
  'Walima',
  'Nikkah',
  'Birthday',
  'Aqiqah',
  'Corporate',
  'Engagement',
]

export default function EventMarquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="event-marquee" aria-hidden="true">
      <div className="event-marquee-track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="event-marquee-item">
            <span className="event-marquee-diamond">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
