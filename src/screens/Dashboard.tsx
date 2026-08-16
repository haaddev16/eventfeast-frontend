'use client'

import { useState } from 'react'
import type { SharedProps, SavedPlan, EventConfig } from '../types'
import { DECOR_PACKAGES as FALLBACK_DECOR } from '../data/catalog'
import AppNavbar from '../components/AppNavbar'
import { useCatalog } from '@/lib/catalog-context'
import { servingCost, servingQty } from '@/lib/serving'
import { formatEventDate } from '@/lib/dates'
import PartyLights from '@/components/PartyLights'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'

interface DashboardProps extends SharedProps {
  savedPlans: SavedPlan[]
  onNewPlan: () => void
  onViewPlan?: (plan: SavedPlan) => void
}

function eventTotal(ev: EventConfig, packages = FALLBACK_DECOR): number {
  const food = ev.selectedItems.reduce((s, i) => s + servingCost(i, ev.guestCount), 0)
  const decor = ev.decorPackage !== 'none'
    ? (packages[ev.decorPackage as keyof typeof packages]?.price ?? 0)
    : 0
  return food + decor
}

export default function Dashboard({
  navigate, darkMode, toggleDarkMode, isLoggedIn, userName, onLogout,
  savedPlans, onNewPlan,
}: DashboardProps) {
  const { decorPackages: DECOR_PACKAGES } = useCatalog()
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null)

  const bg = darkMode ? '#120608' : '#F7F1E6'
  const cardBg = darkMode ? '#1E0B10' : '#FFFCF6'
  const textColor = darkMode ? '#F5EDD8' : '#1A0A0D'
  const mutedColor = darkMode ? '#9B7070' : '#8B6370'
  const borderColor = darkMode ? 'rgba(212,169,62,0.15)' : 'rgba(180,130,50,0.18)'

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })

  const planEventDates = (plan: SavedPlan) => {
    const labels = [...new Set(plan.events.map((ev) => formatEventDate(ev.eventDate)).filter(Boolean))]
    return labels.length ? labels.join(' · ') : formatDate(plan.createdAt)
  }

  return (
    <div className="min-h-screen relative" style={{ background: bg, color: textColor }}>
      <PartyLights on />
      <FestiveAtmosphere density="soft" />
      <AppNavbar
        navigate={navigate} darkMode={darkMode} toggleDarkMode={toggleDarkMode}
        isLoggedIn={isLoggedIn} userName={userName} onLogout={onLogout}
        onNewPlan={onNewPlan} activePage="dashboard"
      />

      <main className="pt-24 pb-16 px-4 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 animate-fade-up">
          <div>
            <h1 className="font-serif text-4xl font-bold" style={{ color: '#7A1F2B' }}>
              My Plans
            </h1>
            <p className="mt-1" style={{ color: mutedColor }}>
              Welcome back, {userName}! You have {savedPlans.length} saved {savedPlans.length === 1 ? 'plan' : 'plans'}.
            </p>
          </div>
          <button
            onClick={onNewPlan}
            className="flex-shrink-0 px-6 py-3 rounded-xl font-semibold text-white text-sm transition-all btn-shine"
            style={{ background: '#7A1F2B' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#5C1520')}
            onMouseLeave={e => (e.currentTarget.style.background = '#7A1F2B')}
          >
            + New Plan
          </button>
        </div>

        {/* Empty State */}
        {savedPlans.length === 0 && (
          <div className="text-center py-20 animate-fade-up stagger-2">
            <div className="text-7xl mb-6 animate-float">🍛</div>
            <h2 className="font-serif text-2xl font-bold mb-2" style={{ color: '#7A1F2B' }}>
              No plans yet
            </h2>
            <p className="mb-8 max-w-sm mx-auto" style={{ color: mutedColor }}>
              Create your first event estimate to see how much food and decor will cost.
            </p>
            <button
              onClick={onNewPlan}
              className="px-8 py-3.5 rounded-xl font-semibold text-white transition-all animate-pulse-gold btn-shine"
              style={{ background: '#7A1F2B' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#5C1520')}
              onMouseLeave={e => (e.currentTarget.style.background = '#7A1F2B')}
            >
              Create Your First Plan
            </button>
          </div>
        )}

        {/* Plans List */}
        <div className="space-y-4">
          {savedPlans.map((plan, idx) => {
            const isExpanded = expandedPlan === plan.id
            const totalGuests = plan.events.reduce((s, e) => s + e.guestCount, 0)
            const eventLabels = plan.events.map(e => e.eventType).join(' · ')

            return (
              <div
                key={plan.id}
                className={`rounded-3xl border overflow-hidden transition-all animate-fade-up stagger-${Math.min(idx + 1, 6)} card-lift`}
                style={{ background: cardBg, borderColor }}
              >
                {/* Plan Card Header */}
                <div
                  className="p-6 cursor-pointer select-none"
                  onClick={() => setExpandedPlan(isExpanded ? null : plan.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{
                            background: plan.planType === 'multi' ? 'rgba(212,169,62,0.15)' : 'rgba(122,31,43,0.08)',
                            color: plan.planType === 'multi' ? '#D4A93E' : '#7A1F2B',
                          }}
                        >
                          {plan.planType === 'multi' ? '💍 Multi-Event' : '🎉 Single Event'}
                        </span>
                        <span className="text-xs" style={{ color: mutedColor }}>{planEventDates(plan)}</span>
                      </div>
                      <p className="font-semibold truncate">{eventLabels}</p>
                      <p className="text-sm mt-0.5" style={{ color: mutedColor }}>
                        {plan.events.length} event{plan.events.length > 1 ? 's' : ''} · {totalGuests.toLocaleString()} guests total
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs" style={{ color: mutedColor }}>Total Estimate</p>
                        <p className="text-2xl font-bold" style={{ color: '#7A1F2B' }}>
                          Rs {plan.grandTotal.toLocaleString()}
                        </p>
                      </div>
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform"
                        style={{
                          background: 'rgba(122,31,43,0.08)',
                          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                      >
                        <svg className="w-4 h-4" style={{ color: '#7A1F2B' }} viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded breakdown */}
                {isExpanded && (
                  <div
                    className="border-t px-6 pb-6"
                    style={{ borderColor, background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,251,243,0.8)' }}
                  >
                    {plan.events.map((ev, i) => (
                      <div key={ev.id} className="mt-5">
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="font-semibold text-sm" style={{ color: '#7A1F2B' }}>
                            {plan.events.length > 1 ? `Event ${i + 1}: ` : ''}{ev.eventType}
                            <span className="font-normal ml-1.5" style={{ color: mutedColor }}>
                              ({ev.guestCount} guests{ev.eventDate ? ` · ${formatEventDate(ev.eventDate)}` : ''})
                            </span>
                          </h3>
                          <span className="text-sm font-bold" style={{ color: '#7A1F2B' }}>
                            Rs {eventTotal(ev, DECOR_PACKAGES).toLocaleString()}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          {ev.selectedItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center text-xs py-1 border-b" style={{ borderColor }}>
                              <span>{item.name}{item.flavor ? ` · ${item.flavor}` : ''}</span>
                              <div className="text-right">
                                <span className="font-medium" style={{ color: textColor }}>
                                  Rs {servingCost(item, ev.guestCount).toLocaleString()}
                                </span>
                                <span className="ml-1" style={{ color: mutedColor }}>
                                  ({servingQty(item, ev.guestCount).toLocaleString()} {item.unit})
                                </span>
                              </div>
                            </div>
                          ))}
                          {ev.decorPackage !== 'none' && (
                            <div className="flex justify-between items-center text-xs py-1" style={{ color: '#D4A93E' }}>
                              <span className="font-medium">
                                {DECOR_PACKAGES[ev.decorPackage as keyof typeof DECOR_PACKAGES]?.label} Decor Package
                              </span>
                              <span className="font-bold">
                                Rs {DECOR_PACKAGES[ev.decorPackage as keyof typeof DECOR_PACKAGES]?.price.toLocaleString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Stats row (if plans exist) */}
        {savedPlans.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mt-8 animate-fade-up">
            {[
              { label: 'Total Plans', value: savedPlans.length.toString() },
              {
                label: 'Total Guests Planned',
                value: savedPlans.reduce((s, p) => s + p.events.reduce((ss, e) => ss + e.guestCount, 0), 0).toLocaleString(),
              },
              {
                label: 'Avg. Plan Cost',
                value: `Rs ${Math.round(savedPlans.reduce((s, p) => s + p.grandTotal, 0) / savedPlans.length).toLocaleString()}`,
              },
            ].map(stat => (
              <div
                key={stat.label}
                className="rounded-2xl border p-4 text-center"
                style={{ background: cardBg, borderColor }}
              >
                <p className="text-2xl font-bold" style={{ color: '#7A1F2B' }}>{stat.value}</p>
                <p className="text-xs mt-1" style={{ color: mutedColor }}>{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
