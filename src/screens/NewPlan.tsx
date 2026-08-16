'use client'

import type { SharedProps, PlanType } from '../types'
import AppNavbar from '../components/AppNavbar'
import PartyLights from '@/components/PartyLights'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'

interface NewPlanProps extends SharedProps {
  onSelect: (type: PlanType) => void
  onNewPlan: () => void
}

const OPTIONS: { type: PlanType; icon: string; title: string; desc: string; badge?: string }[] = [
  {
    type: 'single',
    icon: '🎉',
    title: 'Single Event',
    desc: 'Estimate catering and decor for one occasion — a birthday, aqiqah, corporate dinner, or any standalone function.',
    badge: 'Most Common',
  },
  {
    type: 'multi',
    icon: '💍',
    title: 'Multi-Event Plan',
    desc: 'Plan a full wedding series — Mehndi, Baraat, Walima, and more — each with its own guest list and menu, combined into one grand total.',
    badge: 'Wedding Package',
  },
]

export default function NewPlan({ navigate, darkMode, toggleDarkMode, isLoggedIn, userName, onLogout, onSelect, onNewPlan }: NewPlanProps) {
  const bg = darkMode ? '#120608' : '#F7F1E6'
  const cardBg = darkMode ? '#1E0B10' : '#FFFCF6'
  const textColor = darkMode ? '#F5EDD8' : '#1A0A0D'
  const mutedColor = darkMode ? '#9B7070' : '#8B6370'
  const borderColor = darkMode ? 'rgba(212,169,62,0.15)' : 'rgba(180,130,50,0.18)'

  return (
    <div className="min-h-screen relative" style={{ background: bg, color: textColor }}>
      <PartyLights on />
      <FestiveAtmosphere density="soft" />
      <AppNavbar
        navigate={navigate}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={onLogout}
        onNewPlan={onNewPlan}
        activePage="plan"
      />

      <main className="pt-24 pb-16 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ background: 'rgba(212,169,62,0.15)', color: '#D4A93E' }}
          >
            Step 1 of 4
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3" style={{ color: '#7A1F2B' }}>
            Choose Your Plan Type
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: mutedColor }}>
            Are you planning one event, or a full wedding series with multiple functions?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 tilt-scene">
          {OPTIONS.map((opt, i) => (
            <button
              key={opt.type}
              onClick={() => onSelect(opt.type)}
              className={`relative text-left rounded-3xl border-2 p-8 card-lift animate-fade-up stagger-${i + 2} transition-all group`}
              style={{ background: cardBg, borderColor, color: textColor }}
              onMouseMove={e => {
                const r = e.currentTarget.getBoundingClientRect()
                const x = ((e.clientX - r.left) / r.width - 0.5) * 10
                const y = ((e.clientY - r.top) / r.height - 0.5) * -8
                e.currentTarget.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) translateY(-6px)`
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLButtonElement
                el.style.borderColor = '#D4A93E'
                el.style.boxShadow = '0 0 0 4px rgba(212,169,62,0.12), 0 16px 40px rgba(122,31,43,0.12)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLButtonElement
                el.style.borderColor = borderColor
                el.style.boxShadow = ''
                el.style.transform = ''
              }}
            >
              {opt.badge && (
                <span
                  className="absolute top-5 right-5 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(212,169,62,0.18)', color: '#D4A93E' }}
                >
                  {opt.badge}
                </span>
              )}

              <div className="text-5xl mb-5 animate-float">{opt.icon}</div>
              <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: '#7A1F2B' }}>
                {opt.title}
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: mutedColor }}>
                {opt.desc}
              </p>

              <span
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all btn-shine"
                style={{ background: '#7A1F2B', color: 'white' }}
              >
                Select
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
            </button>
          ))}
        </div>

        <div
          className="mt-8 rounded-2xl p-5 flex items-start gap-3 animate-fade-up stagger-4"
          style={{ background: 'rgba(212,169,62,0.08)', border: '1px solid rgba(212,169,62,0.2)' }}
        >
          <span className="text-xl">💡</span>
          <div>
            <p className="text-sm font-medium mb-0.5" style={{ color: '#7A1F2B' }}>Planning a wedding?</p>
            <p className="text-sm" style={{ color: mutedColor }}>
              Choose Multi-Event to add Mehndi, Baraat, and Walima in one plan — each with their own guest count, menu, and decor. You will get a combined grand total at the end.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
