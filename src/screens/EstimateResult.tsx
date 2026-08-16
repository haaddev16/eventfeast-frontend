'use client'

import { useState, useEffect, useRef } from 'react'
import type { SharedProps, EventConfig, PlanType } from '../types'
import { DECOR_PACKAGES } from '../data/catalog'
import AppNavbar from '../components/AppNavbar'
import { useCatalog } from '@/lib/catalog-context'
import { servingCost, servingQty } from '@/lib/serving'
import { formatEventDate } from '@/lib/dates'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'
import PartyLights from '@/components/PartyLights'

interface EstimateResultProps extends SharedProps {
  events: EventConfig[]
  planType: PlanType
  onSave: () => void | Promise<void>
  onNewPlan: () => void
  onNavigateEvent?: (idx: number) => void
  onAddEvent?: () => void
}

function useCountUp(target: number, duration = 1500): number {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return count
}

function eventTotal(ev: EventConfig): number {
  const food = ev.selectedItems.reduce((s, i) => s + servingCost(i, ev.guestCount), 0)
  const decor = ev.decorPackage !== 'none' ? DECOR_PACKAGES[ev.decorPackage as keyof typeof DECOR_PACKAGES]?.price ?? 0 : 0
  return food + decor
}

function categoryBreakdown(ev: EventConfig): Record<string, number> {
  const result: Record<string, number> = {}
  for (const item of ev.selectedItems) {
    result[item.category] = (result[item.category] || 0) + servingCost(item, ev.guestCount)
  }
  if (ev.decorPackage !== 'none') {
    result['Decor'] = DECOR_PACKAGES[ev.decorPackage as keyof typeof DECOR_PACKAGES]?.price ?? 0
  }
  return result
}

const CATEGORY_COLORS: Record<string, string> = {
  'Rice & Biryani': '#7A1F2B',
  'BBQ & Karahi': '#9B3040',
  'Bread': '#D4A93E',
  'Live Naan': '#D4A93E',
  'Sides': '#E8C86A',
  'Drinks': '#B8922F',
  'Dessert': '#5C1520',
  'Custom': '#8B6370',
  'Decor': '#D4A93E',
}

export default function EstimateResult({
  navigate, darkMode, toggleDarkMode, isLoggedIn, userName, onLogout,
  events, planType, onSave, onNewPlan, onAddEvent,
}: EstimateResultProps) {
  const { decorPackages: DECOR_PACKAGES } = useCatalog()
  const [activeEvent, setActiveEvent] = useState(0)
  const [saved, setSaved] = useState(false)
  const [barsVisible, setBarsVisible] = useState(false)
  const barsRef = useRef<HTMLDivElement>(null)

  const grandTotal = events.reduce((s, ev) => s + eventTotal(ev), 0)
  const animatedTotal = useCountUp(grandTotal, 1600)
  const totalGuests = events.reduce((s, ev) => s + ev.guestCount, 0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setBarsVisible(true) },
      { threshold: 0.3 }
    )
    if (barsRef.current) observer.observe(barsRef.current)
    return () => observer.disconnect()
  }, [activeEvent])

  const handleSave = async () => {
    if (saved) return
    try {
      await Promise.resolve(onSave())
      setSaved(true)
      setTimeout(() => navigate('dashboard'), 1800)
    } catch {
      /* parent surfaces the error */
    }
  }

  const ev = events[activeEvent]
  const breakdown = categoryBreakdown(ev)
  const evTotal = eventTotal(ev)
  const maxCat = Math.max(...Object.values(breakdown), 1)

  const bg = darkMode ? '#120608' : '#F7F1E6'
  const cardBg = darkMode ? '#1E0B10' : '#FFFCF6'
  const textColor = darkMode ? '#F5EDD8' : '#1A0A0D'
  const mutedColor = darkMode ? '#9B7070' : '#8B6370'
  const borderColor = darkMode ? 'rgba(212,169,62,0.15)' : 'rgba(180,130,50,0.18)'

  return (
    <div className="min-h-screen relative" style={{ background: bg, color: textColor }}>
      <PartyLights on />
      <AppNavbar
        navigate={navigate} darkMode={darkMode} toggleDarkMode={toggleDarkMode}
        isLoggedIn={isLoggedIn} userName={userName} onLogout={onLogout}
        onNewPlan={onNewPlan} activePage="plan"
      />

      {saved && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)' }}>
          <div
            className="rounded-3xl p-10 text-center animate-success"
            style={{ background: cardBg }}
          >
            <svg className="w-20 h-20 mx-auto mb-4" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="38" fill="rgba(212,169,62,0.15)" stroke="#D4A93E" strokeWidth="2" />
              <polyline
                className="check-draw"
                points="22,40 35,53 58,28"
                fill="none" stroke="#7A1F2B" strokeWidth="4"
                strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
            <p className="font-serif text-2xl font-bold" style={{ color: '#7A1F2B' }}>Plan Saved!</p>
            <p className="text-sm mt-2" style={{ color: mutedColor }}>Redirecting to dashboard…</p>
          </div>
        </div>
      )}

      <main className="pt-24 pb-16 px-4 max-w-5xl mx-auto">
        {/* Hero total */}
        <div
          className="rounded-3xl p-8 md:p-12 text-center mb-8 animate-fade-up relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #7A1F2B 0%, #5C1520 50%, #8A2A38 100%)' }}
        >
          <FestiveAtmosphere density="soft" />
          <div
            className="absolute inset-0 dot-pattern opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)' }}
          />
          <div
            className="absolute -top-16 -right-10 w-56 h-56 rounded-full opacity-30 animate-blob pointer-events-none"
            style={{ background: 'radial-gradient(circle, #D4A93E 0%, transparent 70%)' }}
          />
          <p className="text-sm font-medium uppercase tracking-widest mb-4 relative" style={{ color: 'rgba(212,169,62,0.8)' }}>
            {planType === 'multi' ? 'Grand Total — All Events Combined' : 'Estimated Total'}
          </p>
          <p className="font-serif text-5xl md:text-7xl font-bold text-white relative mb-2 total-glow">
            Rs {animatedTotal.toLocaleString()}
          </p>
          {planType === 'multi' && (
            <p className="text-sm relative" style={{ color: 'rgba(255,255,255,0.65)' }}>
              {events.length} events · {totalGuests.toLocaleString()} total guests
            </p>
          )}
          {planType === 'single' && (
            <p className="text-sm relative" style={{ color: 'rgba(255,255,255,0.65)' }}>
              {events[0].eventType} · {events[0].guestCount.toLocaleString()} guests
              {events[0].eventDate ? ` · ${formatEventDate(events[0].eventDate)}` : ''}
            </p>
          )}
          <p className="text-xs mt-3 relative" style={{ color: 'rgba(255,255,255,0.4)' }}>
            All figures are estimates — verify with your caterer
          </p>
        </div>

        {/* Multi-event summary cards */}
        {planType === 'multi' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 animate-fade-up stagger-2">
            {events.map((e, i) => (
              <button
                key={e.id}
                onClick={() => { setActiveEvent(i); setBarsVisible(false) }}
                className="rounded-2xl border p-5 text-left transition-all card-lift"
                style={{
                  background: activeEvent === i ? (darkMode ? 'rgba(212,169,62,0.1)' : '#F8EFD4') : cardBg,
                  borderColor: activeEvent === i ? '#D4A93E' : borderColor,
                }}
              >
                <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: mutedColor }}>
                  Event {i + 1}
                </p>
                <p className="font-semibold text-sm mb-0.5">{e.eventType}</p>
                <p className="text-xs mb-2" style={{ color: mutedColor }}>
                  {e.guestCount} guests{e.eventDate ? ` · ${formatEventDate(e.eventDate)}` : ''}
                </p>
                <p className="text-lg font-bold" style={{ color: '#7A1F2B' }}>
                  Rs {eventTotal(e).toLocaleString()}
                </p>
              </button>
            ))}
            {onAddEvent && (
              <button
                onClick={onAddEvent}
                className="rounded-2xl border-2 border-dashed p-5 text-left transition-all card-lift"
                style={{ borderColor, background: 'transparent', color: textColor }}
              >
                <p className="text-2xl mb-2">＋</p>
                <p className="font-semibold text-sm" style={{ color: '#7A1F2B' }}>Add another event</p>
                <p className="text-xs mt-1" style={{ color: mutedColor }}>Mehndi, Baraat, Walima…</p>
              </button>
            )}
          </div>
        )}

        {/* Event tabs for multi-event */}
        {planType === 'multi' && events.length > 1 && (
          <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
            {events.map((e, i) => (
              <button
                key={e.id}
                onClick={() => { setActiveEvent(i); setBarsVisible(false) }}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  background: activeEvent === i ? '#7A1F2B' : (darkMode ? 'rgba(255,255,255,0.07)' : '#EDE4D2'),
                  color: activeEvent === i ? 'white' : textColor,
                }}
              >
                {e.eventType}
              </button>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Itemized Breakdown */}
          <div
            className="rounded-3xl border p-6 animate-fade-up stagger-3"
            style={{ background: cardBg, borderColor }}
          >
            <h2 className="font-serif text-xl font-bold mb-1" style={{ color: '#7A1F2B' }}>
              Itemized Breakdown
            </h2>
            <p className="text-sm mb-4" style={{ color: mutedColor }}>
              {ev.eventType} · {ev.guestCount} guests
              {ev.eventDate ? ` · ${formatEventDate(ev.eventDate)}` : ''}
            </p>

            <div className="space-y-2">
              {ev.selectedItems.map(item => {
                const totalQty = servingQty(item, ev.guestCount)
                const totalCost = servingCost(item, ev.guestCount)
                return (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor }}>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}{item.flavor ? ` · ${item.flavor}` : ''}</p>
                      <p className="text-xs" style={{ color: mutedColor }}>
                        {totalQty.toLocaleString()} {item.unit} needed
                      </p>
                    </div>
                    <p className="text-sm font-bold ml-4 flex-shrink-0" style={{ color: '#7A1F2B' }}>
                      Rs {totalCost.toLocaleString()}
                    </p>
                  </div>
                )
              })}

              {ev.decorPackage !== 'none' && (
                <div className="flex items-center justify-between py-2 border-t-2" style={{ borderColor: '#D4A93E' }}>
                  <div>
                    <p className="text-sm font-medium">
                      {DECOR_PACKAGES[ev.decorPackage as keyof typeof DECOR_PACKAGES]?.label} Decor Package
                    </p>
                    <p className="text-xs" style={{ color: mutedColor }}>Flat fee per event</p>
                  </div>
                  <p className="text-sm font-bold" style={{ color: '#D4A93E' }}>
                    Rs {DECOR_PACKAGES[ev.decorPackage as keyof typeof DECOR_PACKAGES]?.price.toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            <div
              className="mt-4 pt-4 border-t-2 flex justify-between items-center"
              style={{ borderColor: '#7A1F2B' }}
            >
              <span className="font-semibold" style={{ color: '#7A1F2B' }}>Event Subtotal</span>
              <span className="text-xl font-bold" style={{ color: '#7A1F2B' }}>
                Rs {evTotal.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Bar Chart */}
          <div
            ref={barsRef}
            className="rounded-3xl border p-6 animate-fade-up stagger-4"
            style={{ background: cardBg, borderColor }}
          >
            <h2 className="font-serif text-xl font-bold mb-1" style={{ color: '#7A1F2B' }}>
              Cost Distribution
            </h2>
            <p className="text-sm mb-6" style={{ color: mutedColor }}>By category</p>

            {Object.keys(breakdown).length === 0 ? (
              <div className="text-center py-10" style={{ color: mutedColor }}>
                <p className="text-4xl mb-2">📊</p>
                <p className="text-sm">No items selected</p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(breakdown)
                  .sort(([, a], [, b]) => b - a)
                  .map(([cat, cost], idx) => {
                    const pct = Math.round((cost / evTotal) * 100)
                    const barWidth = (cost / maxCat) * 100
                    const color = CATEGORY_COLORS[cat] || '#7A1F2B'
                    return (
                      <div key={cat}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs font-medium">{cat}</span>
                          <span className="text-xs font-bold" style={{ color }}>
                            {pct}% · Rs {cost.toLocaleString()}
                          </span>
                        </div>
                        <div
                          className="h-3 rounded-full overflow-hidden"
                          style={{ background: darkMode ? 'rgba(255,255,255,0.08)' : '#EDE4D2' }}
                        >
                          <div
                            className="h-full rounded-full bar-animate"
                            style={{
                              width: `${barWidth}%`,
                              background: color,
                              animationDelay: `${idx * 0.1}s`,
                              animationPlayState: barsVisible ? 'running' : 'paused',
                            }}
                          />
                        </div>
                      </div>
                    )
                  })}
              </div>
            )}

            <div
              className="mt-6 p-4 rounded-2xl"
              style={{ background: 'rgba(122,31,43,0.05)', border: '1px solid rgba(122,31,43,0.1)' }}
            >
              <p className="text-xs font-medium mb-1" style={{ color: mutedColor }}>Per-person average</p>
              <p className="text-2xl font-bold" style={{ color: '#7A1F2B' }}>
                Rs {ev.guestCount ? Math.round(evTotal / ev.guestCount).toLocaleString() : 0}
              </p>
              <p className="text-xs" style={{ color: mutedColor }}>per guest for {ev.eventType}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8 animate-fade-up stagger-5">
          <button
            onClick={handleSave}
            disabled={saved}
            className="flex-1 py-4 rounded-2xl font-semibold text-white text-base transition-all disabled:opacity-60 animate-pulse-gold btn-shine"
            style={{ background: '#7A1F2B' }}
            onMouseEnter={e => { if (!saved) (e.currentTarget as HTMLButtonElement).style.background = '#5C1520' }}
            onMouseLeave={e => { if (!saved) (e.currentTarget as HTMLButtonElement).style.background = '#7A1F2B' }}
          >
            💾 Save This Plan
          </button>
          <button
            onClick={onNewPlan}
            className="flex-1 py-4 rounded-2xl font-semibold text-base border-2 transition-all"
            style={{ borderColor: '#7A1F2B', color: '#7A1F2B', background: 'transparent' }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.background = '#7A1F2B'
              el.style.color = 'white'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.background = 'transparent'
              el.style.color = '#7A1F2B'
            }}
          >
            + Start New Plan
          </button>
        </div>
      </main>
    </div>
  )
}
