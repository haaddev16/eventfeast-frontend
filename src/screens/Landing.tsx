'use client'

import { useState, useEffect, useRef } from 'react'
import type { SharedProps } from '../types'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'
import Logo from '@/components/Logo'
import OrnamentDivider from '@/components/OrnamentDivider'
import EventMarquee from '@/components/EventMarquee'
import PaisleyMandala from '@/components/PaisleyMandala'
import DholWala from '@/components/DholWala'
import CtaPhoto from '@/components/CtaPhoto'
import PartyLights from '@/components/PartyLights'

interface LandingProps extends SharedProps {
  onGetStarted: () => void
}

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, visible }
}

function useCountWhenVisible(target: number, visible: boolean, duration = 1500, decimals = 0) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!visible) {
      setValue(0)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setValue(target)
      return
    }
    let raf = 0
    let start: number | null = null
    const tick = (now: number) => {
      if (start === null) start = now
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      const next = target * eased
      setValue(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setValue(target)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, visible, duration, decimals])
  return value
}

const FEATURES = [
  { icon: '📐', title: 'Accurate Quantity Estimates', desc: 'Get precise kg/liter/piece requirements per item based on your exact guest count and menu selection.' },
  { icon: '🎊', title: 'Single or Multi-Function', desc: 'Plan one event or a full wedding series — Mehndi, Baraat, Walima — each tracked separately.' },
  { icon: '🌸', title: 'Decor Package Options', desc: 'Choose from Basic, Standard, or Premium stage and decor packages and see the cost added instantly.' },
  { icon: '💾', title: 'Save & Compare Plans', desc: 'Save multiple estimates to your account, revisit any time, and compare different menu configurations.' },
]

const STEPS = [
  { num: '01', title: 'Choose Event Type', desc: 'Pick from Mehndi, Walima, Birthday, Aqiqah, Corporate, or any custom occasion.' },
  { num: '02', title: 'Set Guest Count', desc: 'Enter how many guests you are expecting. Add a buffer for walk-ins if needed.' },
  { num: '03', title: 'Pick Menu & Decor', desc: 'Browse our catalog of Pakistani catering items, set quantities, and choose a decor package.' },
  { num: '04', title: 'Get Instant Estimate', desc: 'See your full itemized breakdown — quantities and costs — ready to share with your caterer.' },
]

const TESTIMONIALS = [
  {
    name: 'Sana Malik',
    location: 'Lahore',
    event: 'Wedding — Walima',
    text: 'EventFeast saved us from overspending on our Walima. We finally had a clear number before calling any caterer. Ended up saving almost Rs 50,000!',
    avatar: '👩',
    rating: 5,
  },
  {
    name: 'Imran Chaudhry',
    location: 'Karachi',
    event: 'Corporate Dinner',
    text: 'Used it for a 300-person corporate dinner. The itemized breakdown was exactly what I needed to present to management for budget approval.',
    avatar: '👨',
    rating: 5,
  },
  {
    name: 'Fatima & Usman',
    location: 'Islamabad',
    event: 'Full Wedding Package',
    text: 'We planned our Mehndi, Baraat, and Walima all in one place. The combined grand total helped us negotiate a much better deal with our caterer.',
    avatar: '👫',
    rating: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-sm" style={{ color: '#D4A93E' }}>★</span>
      ))}
    </div>
  )
}

const NAV_LINKS = ['How It Works', 'Features', 'About', 'Contact']

function NavTitle({
  item,
  color,
  onClick,
  delay = 0,
}: {
  item: string
  color: string
  onClick: () => void
  delay?: number
}) {
  return (
    <button
      onClick={onClick}
      className="nav-title px-4 py-2 rounded-lg text-sm font-medium"
      style={{ color }}
      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(212,169,62,0.12)')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      {item.split('').map((ch, i) => (
        <span
          key={`${item}-${i}`}
          className="nav-title-letter"
          style={{ animationDelay: `${delay + i * 0.045}s` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </button>
  )
}

export default function Landing({ navigate, isLoggedIn, onGetStarted }: LandingProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [showBackTop, setShowBackTop] = useState(false)
  const [lightsOn, setLightsOn] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', msg: '' })
  const [contactSent, setContactSent] = useState(false)

  const featuresReveal = useScrollReveal()
  const aboutReveal = useScrollReveal()
  const stepsReveal = useScrollReveal()
  const testReveal = useScrollReveal()

  const spendCount = useCountWhenVisible(2.4, aboutReveal.visible, 1600, 1)
  const wasteCount = useCountWhenVisible(68, aboutReveal.visible, 1400)
  const underCount = useCountWhenVisible(24, aboutReveal.visible, 1550)
  const plannedCount = useCountWhenVisible(8, aboutReveal.visible, 1700)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      setShowBackTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenu(false)
  }

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault()
    setContactSent(true)
    setContactForm({ name: '', email: '', msg: '' })
  }

  const bg = '#120608'
  const textColor = '#F5EDD8'
  const mutedColor = '#9B7070'
  const borderColor = 'rgba(212,169,62,0.12)'
  const cardBg = '#1E0B10'
  const sectionBg = '#160A0D'
  const inputBg = '#2A0F14'
  const altSection = '#1E0B10'

  const navBg = scrolled ? 'rgba(18,6,8,0.96)' : 'transparent'

  return (
    <div className="dark" style={{ backgroundColor: bg, color: textColor }}>
      <PartyLights on={lightsOn} />
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: navBg,
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,169,62,0.2)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center"
            aria-label="EventFeast home"
          >
            <Logo variant="onDark" size="md" />
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item, i) => (
              <NavTitle
                key={item}
                item={item}
                delay={0.08 * i}
                color={scrolled ? 'rgba(255,255,255,0.8)' : '#F5EDD8'}
                onClick={() => scrollTo(item.toLowerCase().replace(/ /g, '-'))}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className={`bulb-toggle ${lightsOn ? 'bulb-on' : ''}`}
              onClick={() => setLightsOn(on => !on)}
              aria-pressed={lightsOn}
              aria-label={lightsOn ? 'Turn festive lights off' : 'Turn festive lights on'}
              title={lightsOn ? 'Lights off' : 'Lights on'}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M9 21h6M10 18h4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M8.2 14.2A5.6 5.6 0 1 1 15.8 14.2c-.7.8-1.3 1.7-1.5 2.8H9.7c-.2-1.1-.8-2-1.5-2.8Z"
                  fill="currentColor"
                  opacity="0.92"
                />
                <path
                  d="M10.4 10.2 12 12l1.6-1.8"
                  fill="none"
                  stroke="#1A0A0D"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity={lightsOn ? 0.55 : 0.25}
                />
              </svg>
            </button>
            <button
              onClick={() => navigate('auth')}
              className="hidden sm:block px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{ color: scrolled ? 'rgba(255,255,255,0.85)' : '#F5EDD8' }}
            >
              Login
            </button>
            <button
              onClick={onGetStarted}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ background: '#7A1F2B' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#5C1520')}
              onMouseLeave={e => (e.currentTarget.style.background = '#7A1F2B')}
            >
              Get Started
            </button>
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg"
              style={{ color: scrolled ? 'white' : textColor }}
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div
            className="md:hidden border-t px-6 py-4 space-y-2"
            style={{ background: '#1E0B10', borderColor }}
          >
            {NAV_LINKS.map(item => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace(/ /g, '-'))}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium"
                style={{ color: textColor }}
              >
                {item}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => { navigate('auth'); setMobileMenu(false) }}
                className="flex-1 py-2 rounded-xl text-sm font-medium border"
                style={{ borderColor: '#7A1F2B', color: '#7A1F2B' }}
              >
                Login
              </button>
              <button
                onClick={() => { onGetStarted(); setMobileMenu(false) }}
                className="flex-1 py-2 rounded-xl text-sm font-semibold text-white"
                style={{ background: '#7A1F2B' }}
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1E0B10 0%, #2A0F14 40%, #1A0A0D 100%)',
        }}
      >
        <FestiveAtmosphere />
        {/* Decorative circles */}
        <div
          className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full animate-blob"
          style={{
            opacity: 0.2,
            background: 'radial-gradient(circle, #D4A93E 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full animate-blob-delay"
          style={{
            opacity: 0.1,
            background: 'radial-gradient(circle, #7A1F2B 0%, transparent 70%)',
          }}
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-[0.16] pointer-events-none hidden md:block">
          <PaisleyMandala />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[minmax(0,170px)_minmax(0,1fr)_minmax(0,170px)] xl:grid-cols-[minmax(0,240px)_minmax(0,1fr)_minmax(0,240px)] items-center">
          <div className="hidden lg:flex justify-center">
            <DholWala side="left" />
          </div>

          <div className="text-center py-28">
          <h1
            className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6 headline-reveal"
            style={{ color: '#7A1F2B' }}
          >
            Plan Your Event's Food & Decor —
            <span className="italic block text-shimmer">Without the Guesswork.</span>
          </h1>
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up stagger-2"
            style={{ color: mutedColor }}
          >
            EventFeast calculates exactly how much food you need and what it will cost — per item, per event, per guest. Perfect for weddings, birthdays, aqiqah, and corporate functions across Pakistan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up stagger-3">
            <button
              onClick={onGetStarted}
              className="px-8 py-4 rounded-2xl font-semibold text-white text-lg transition-all animate-pulse-gold btn-shine magnetic"
              style={{ background: '#7A1F2B', boxShadow: '0 8px 32px rgba(122,31,43,0.35)' }}
              onMouseMove={e => {
                const r = e.currentTarget.getBoundingClientRect()
                const x = (e.clientX - r.left - r.width / 2) * 0.12
                const y = (e.clientY - r.top - r.height / 2) * 0.12
                e.currentTarget.style.transform = `translate(${x}px, ${y}px)`
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#5C1520')}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#7A1F2B'
                e.currentTarget.style.transform = ''
              }}
            >
              🚀 Get Started — Free
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              className="px-8 py-4 rounded-2xl font-semibold text-base border-2 transition-all"
              style={{ borderColor: '#7A1F2B', color: '#7A1F2B' }}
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
              See How It Works ↓
            </button>
          </div>

          <div className="mt-8 flex justify-center pk-ribbon">
            <span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold"
              style={{
                background: 'rgba(212,169,62,0.12)',
                color: '#E8C86A',
                border: '1px solid rgba(212,169,62,0.45)',
                boxShadow: '0 8px 22px rgba(122,31,43,0.08)',
              }}
            >
              <span aria-hidden="true">🇵🇰</span>
              Built for Pakistani Events
            </span>
          </div>

          {/* Trust badges */}
          <div className="mt-14 flex flex-wrap justify-center gap-6 animate-fade-up stagger-4">
            {[
              { icon: '🔒', text: 'Secure & Private' },
              { icon: '📊', text: 'Real Market Rates' },
              { icon: '🆓', text: 'Free to Use' },
            ].map(b => (
              <div key={b.text} className="flex items-center gap-2">
                <span>{b.icon}</span>
                <span className="text-sm font-medium" style={{ color: mutedColor }}>{b.text}</span>
              </div>
            ))}
          </div>
          <EventMarquee />
          </div>

          <div className="hidden lg:flex justify-center">
            <DholWala side="right" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
            style={{ borderColor: 'rgba(122,31,43,0.3)' }}
          >
            <div className="w-1 h-2 rounded-full scroll-dot" style={{ background: '#D4A93E' }} />
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 px-6" style={{ background: sectionBg }}>
        <div
          ref={featuresReveal.ref}
          className="max-w-5xl mx-auto"
        >
          <div
            className={`text-center mb-14 transition-all duration-700 ${featuresReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ background: 'rgba(212,169,62,0.12)', color: '#D4A93E' }}
            >
              Features
            </span>
            <h2 className="font-serif text-4xl font-bold" style={{ color: '#7A1F2B' }}>
              Everything You Need to Plan with Confidence
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feat, i) => (
              <div
                key={feat.title}
                className="rounded-2xl border p-6 card-lift transition-all"
                style={{
                  background: cardBg,
                  borderColor,
                  opacity: featuresReveal.visible ? 1 : 0,
                  transform: featuresReveal.visible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.55s ease ${i * 0.1}s, transform 0.55s ease ${i * 0.1}s`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: 'rgba(212,169,62,0.12)' }}
                >
                  {feat.icon}
                </div>
                <h3 className="font-semibold mb-2 text-sm leading-snug">{feat.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: mutedColor }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrnamentDivider />

      {/* ── About ── */}
      <section id="about" className="py-20 px-6" style={{ background: altSection }}>
        <div
          ref={aboutReveal.ref}
          className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        >
          <div
            className={`transition-all duration-700 ${aboutReveal.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ background: 'rgba(212,169,62,0.15)', color: '#D4A93E' }}
            >
              About
            </span>
            <h2 className="font-serif text-4xl font-bold mb-5 leading-snug" style={{ color: '#7A1F2B' }}>
              The Problem With Event Food Planning in Pakistan
            </h2>
            <p className="mb-4 leading-relaxed" style={{ color: mutedColor }}>
              Planning food for an event in Pakistan is largely guesswork. Hosts either over-order — wasting thousands of rupees — or under-order, which is socially embarrassing when food runs out before guests are served.
            </p>
            <p className="mb-6 leading-relaxed" style={{ color: mutedColor }}>
              There is no simple tool that gives you a realistic estimate of how much food to order and what it will cost, based on your actual guest count and chosen menu. Until now.
            </p>
            <div className="space-y-3">
              {[
                'Per-item quantity calculation based on Pakistani catering standards',
                'Current 2025–2026 market rate estimates baked in',
                'Optional decor packages so you have one combined budget number',
              ].map(point => (
                <div key={point} className="flex items-start gap-3">
                  <span className="text-base mt-0.5" style={{ color: '#D4A93E' }}>✦</span>
                  <p className="text-sm leading-relaxed" style={{ color: mutedColor }}>{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${aboutReveal.visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{ background: '#7A1F2B' }}
            >
              <div className="absolute top-3 right-3 opacity-[0.12] pointer-events-none">
                <Logo variant="onDark" size="xl" wordmark={false} animated={false} />
              </div>
              <div className="relative">
                <p className="font-serif text-5xl font-bold text-white mb-1 tabular-nums">
                  Rs {spendCount.toFixed(1)}L+
                </p>
                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>average over-spend on wedding catering in Pakistan</p>
                <div className="space-y-4">
                  {[
                    { label: 'Over-ordering waste', shown: wasteCount, bar: '#D4A93E' },
                    { label: 'Under-ordering incidents', shown: underCount, bar: '#E8C86A' },
                    { label: 'Planned accurately', shown: plannedCount, bar: '#C97A84' },
                  ].map(stat => (
                    <div key={stat.label}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span style={{ color: 'rgba(255,255,255,0.8)' }}>{stat.label}</span>
                        <span className="font-bold text-white tabular-nums">{stat.shown}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.12)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${stat.shown}%`,
                            background: stat.bar,
                            transition: 'width 0.08s linear',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs mt-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  Illustrative estimates — actual figures vary by event
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-20 px-6" style={{ background: sectionBg }}>
        <div ref={stepsReveal.ref} className="max-w-5xl mx-auto">
          <div
            className={`text-center mb-14 transition-all duration-700 ${stepsReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ background: 'rgba(122,31,43,0.08)', color: '#7A1F2B' }}
            >
              How It Works
            </span>
            <h2 className="font-serif text-4xl font-bold" style={{ color: '#7A1F2B' }}>
              Your Estimate in 4 Simple Steps
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                className="relative"
                style={{
                  opacity: stepsReveal.visible ? 1 : 0,
                  transform: stepsReveal.visible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.55s ease ${i * 0.12}s, transform 0.55s ease ${i * 0.12}s`,
                }}
              >
                <div
                  className="rounded-3xl border p-6 h-full card-lift"
                  style={{ background: cardBg, borderColor }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm mb-4"
                    style={{ background: '#7A1F2B', color: '#D4A93E' }}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: mutedColor }}>{step.desc}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 -right-3 z-10 text-lg"
                    style={{ color: '#D4A93E' }}
                  >→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrnamentDivider />

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-20 px-6" style={{ background: altSection }}>
        <div ref={testReveal.ref} className="max-w-5xl mx-auto">
          <div
            className={`text-center mb-14 transition-all duration-700 ${testReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ background: 'rgba(212,169,62,0.12)', color: '#D4A93E' }}
            >
              Testimonials
            </span>
            <h2 className="font-serif text-4xl font-bold" style={{ color: '#7A1F2B' }}>
              Families Who Planned Smarter
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className="rounded-3xl border p-6 card-lift"
                style={{
                  background: cardBg,
                  borderColor,
                  opacity: testReveal.visible ? 1 : 0,
                  transform: testReveal.visible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.55s ease ${i * 0.12}s, transform 0.55s ease ${i * 0.12}s`,
                }}
              >
                <Stars count={t.rating} />
                <p className="text-sm leading-relaxed my-4 italic" style={{ color: mutedColor }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor }}>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(122,31,43,0.08)' }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs" style={{ color: mutedColor }}>{t.event} · {t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative overflow-hidden py-16 px-6" style={{ background: '#7A1F2B' }}>
        <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #D4A93E, transparent 70%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)_minmax(0,280px)] items-center gap-6">
          <div className="hidden lg:flex justify-center">
            <CtaPhoto
              src="/images/banquet-night.png"
              alt="Candlelit wedding banquet table with hanging lights"
              position="center 42%"
            />
          </div>
          <div className="text-center py-4">
            <div className="flex justify-center mb-5">
              <Logo variant="onDark" size="lg" wordmark={false} />
            </div>
            <h2 className="font-serif text-4xl font-bold text-white mb-4">
              Ready to Plan Your Event?
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Join hundreds of families who have stopped guessing and started planning with confidence.
            </p>
            <button
              onClick={onGetStarted}
              className="px-10 py-4 rounded-2xl font-semibold text-maroon text-lg transition-all btn-shine"
              style={{ background: '#D4A93E' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#E8C86A')}
              onMouseLeave={e => (e.currentTarget.style.background = '#D4A93E')}
            >
              Create Free Account →
            </button>
            <div className="lg:hidden flex gap-3 justify-center mt-8">
              <CtaPhoto
                compact
                src="/images/banquet-night.png"
                alt="Candlelit wedding banquet table with hanging lights"
                position="center 42%"
              />
              <CtaPhoto
                compact
                src="/images/wedding-cake.png"
                alt="Three-tier white and gold wedding cake"
                position="center 18%"
              />
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <CtaPhoto
              src="/images/wedding-cake.png"
              alt="Three-tier white and gold wedding cake"
              position="center 18%"
            />
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20 px-6" style={{ background: sectionBg }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ background: 'rgba(212,169,62,0.12)', color: '#D4A93E' }}
            >
              Contact
            </span>
            <h2 className="font-serif text-4xl font-bold" style={{ color: '#7A1F2B' }}>Get in Touch</h2>
            <p className="mt-2" style={{ color: mutedColor }}>Have questions or feedback? We would love to hear from you.</p>
          </div>

          <div
            className="rounded-3xl border p-8"
            style={{ background: cardBg, borderColor }}
          >
            {contactSent ? (
              <div className="text-center py-8 animate-success">
                <div className="text-5xl mb-4">✅</div>
                <p className="font-semibold text-lg" style={{ color: '#7A1F2B' }}>Message sent!</p>
                <p className="text-sm mt-1" style={{ color: mutedColor }}>We will get back to you soon.</p>
                <button
                  onClick={() => setContactSent(false)}
                  className="mt-4 text-sm underline"
                  style={{ color: '#D4A93E' }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContact} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: mutedColor }}>Name</label>
                    <input
                      type="text" required placeholder="Your name"
                      value={contactForm.name}
                      onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                      className="w-full px-3 py-3 rounded-xl border text-sm gold-focus"
                      style={{ background: inputBg, borderColor, color: textColor }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: mutedColor }}>Email</label>
                    <input
                      type="email" required placeholder="you@example.com"
                      value={contactForm.email}
                      onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                      className="w-full px-3 py-3 rounded-xl border text-sm gold-focus"
                      style={{ background: inputBg, borderColor, color: textColor }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: mutedColor }}>Message</label>
                  <textarea
                    required placeholder="Tell us what you are thinking…"
                    rows={4}
                    value={contactForm.msg}
                    onChange={e => setContactForm(p => ({ ...p, msg: e.target.value }))}
                    className="w-full px-3 py-3 rounded-xl border text-sm gold-focus resize-none"
                    style={{ background: inputBg, borderColor, color: textColor }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-semibold text-white transition-all btn-shine"
                  style={{ background: '#7A1F2B' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#5C1520')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#7A1F2B')}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#1A0A0D', color: 'rgba(245,237,216,0.6)' }}>
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="mb-3">
                <Logo variant="onDark" size="md" />
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                A free tool for estimating event catering costs and quantities for Pakistani weddings and functions.
              </p>
              <div className="flex gap-3 mt-4">
                {['📘', '📸', '🐦', '💼'].map((icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-base transition-all"
                    style={{ background: 'rgba(255,255,255,0.08)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(212,169,62,0.2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#D4A93E' }}>Product</p>
              <div className="space-y-2">
                {['Features', 'How It Works', 'Pricing', 'FAQ'].map(link => (
                  <button key={link} className="block text-sm hover:text-white transition-colors">{link}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#D4A93E' }}>Company</p>
              <div className="space-y-2">
                {['About', 'Privacy Policy', 'Terms of Use', 'Contact'].map(link => (
                  <button key={link} className="block text-sm hover:text-white transition-colors">{link}</button>
                ))}
              </div>
            </div>
          </div>
          <div
            className="pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-2 text-xs"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <p>© 2026 EventFeast. All rights reserved.</p>
            <p style={{ color: 'rgba(212,169,62,0.5)' }}>
              Estimates are approximate — always confirm with your caterer.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      {showBackTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-white transition-all animate-scale-in"
          style={{ background: '#7A1F2B' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#5C1520')}
          onMouseLeave={e => (e.currentTarget.style.background = '#7A1F2B')}
        >
          ↑
        </button>
      )}
    </div>
  )
}
