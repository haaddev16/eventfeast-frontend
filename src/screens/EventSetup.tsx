'use client'

import { useState, useEffect } from 'react'
import type { SharedProps, EventConfig, PlanType } from '../types'
import { EVENT_TYPES } from '../data/catalog'
import AppNavbar from '../components/AppNavbar'
import { sanitizeText } from '@/lib/sanitize'
import { useCatalog } from '@/lib/catalog-context'
import { formatEventDate, formatEventTimeRange } from '@/lib/dates'
import PartyLights from '@/components/PartyLights'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'
import PlanStepper from '@/components/PlanStepper'
import EventTypeField from '@/components/EventTypeField'
import EventDateField from '@/components/EventDateField'
import EventTimeSlots from '@/components/EventTimeSlots'
import GuestCountField from '@/components/GuestCountField'

interface EventSetupProps extends SharedProps {
  event: EventConfig
  eventIndex: number
  totalEvents: number
  planType: PlanType
  onDone: (ev: EventConfig) => void
  onNewPlan: () => void
  onAddEvent?: () => void
}

export default function EventSetup({
  navigate, darkMode, toggleDarkMode, isLoggedIn, userName, onLogout,
  event, eventIndex, totalEvents, planType, onDone, onNewPlan, onAddEvent,
}: EventSetupProps) {
  const { eventTypes } = useCatalog()
  const types = eventTypes.length ? eventTypes : EVENT_TYPES
  const [eventType, setEventType] = useState(event.eventType || '')
  const [customType, setCustomType] = useState('')
  const [guestCount, setGuestCount] = useState(event.guestCount || 100)
  const [eventDate, setEventDate] = useState(event.eventDate || '')
  const [eventStartTime, setEventStartTime] = useState(event.eventStartTime || '')
  const [eventEndTime, setEventEndTime] = useState(event.eventEndTime || '')
  const [error, setError] = useState('')

  useEffect(() => {
    setEventType(event.eventType || '')
    setGuestCount(event.guestCount || 100)
    setEventDate(event.eventDate || '')
    setEventStartTime(event.eventStartTime || '')
    setEventEndTime(event.eventEndTime || '')
  }, [event])

  const handleContinue = () => {
    if (!eventType) { setError('Please select an event type.'); return }
    if (!eventDate) { setError('Please choose the event date.'); return }
    if (!eventStartTime || !eventEndTime) { setError('Please choose a 4-hour time slot.'); return }
    if (guestCount < 1) { setError('Guest count must be at least 1.'); return }
    const finalType = eventType === 'Other' ? (sanitizeText(customType) || 'Custom Event') : eventType
    setError('')
    onDone({ ...event, eventType: finalType, eventDate, eventStartTime, eventEndTime, guestCount })
  }

  const bg = darkMode ? '#120608' : '#F7F1E6'
  const cardBg = darkMode ? '#1E0B10' : '#FFFCF6'
  const textColor = darkMode ? '#F5EDD8' : '#1A0A0D'
  const mutedColor = darkMode ? '#9B7070' : '#8B6370'
  const borderColor = darkMode ? 'rgba(212,169,62,0.15)' : 'rgba(180,130,50,0.18)'
  const inputBg = darkMode ? '#2A0F14' : '#FFFDF8'
  const field = { inputBg, textColor, mutedColor, borderColor }

  return (
    <div className="min-h-screen relative" style={{ background: bg, color: textColor }}>
      <PartyLights on />
      <FestiveAtmosphere density="soft" />
      <AppNavbar
        navigate={navigate} darkMode={darkMode} toggleDarkMode={toggleDarkMode}
        isLoggedIn={isLoggedIn} userName={userName} onLogout={onLogout}
        onNewPlan={onNewPlan} activePage="plan"
      />
      <main className="pt-24 pb-16 px-4 max-w-2xl mx-auto">
        {planType === 'multi' && (
          <PlanStepper
            totalEvents={totalEvents}
            eventIndex={eventIndex}
            darkMode={darkMode}
            mutedColor={mutedColor}
            borderColor={borderColor}
            onAddEvent={onAddEvent}
          />
        )}
        <div className="text-center mb-10 animate-fade-up">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ background: 'rgba(212,169,62,0.15)', color: '#D4A93E' }}
          >
            Step 2 of 4
          </span>
          <h1 className="font-serif text-4xl font-bold mb-2" style={{ color: '#7A1F2B' }}>Event Details</h1>
          <p style={{ color: mutedColor }}>
            Tell us about {planType === 'multi' ? `event ${eventIndex + 1}` : 'your event'}
          </p>
        </div>
        <div className="rounded-3xl border p-8 shadow-sm animate-fade-up stagger-2" style={{ background: cardBg, borderColor }}>
          <EventTypeField types={types} eventType={eventType} customType={customType} onType={setEventType} onCustom={setCustomType} {...field} />
          <EventDateField eventDate={eventDate} onChange={setEventDate} darkMode={darkMode} {...field} />
          <EventTimeSlots start={eventStartTime} end={eventEndTime} onChange={(s, e) => { setEventStartTime(s); setEventEndTime(e) }} {...field} />
          <GuestCountField guestCount={guestCount} onChange={setGuestCount} {...field} />
          {eventType && (
            <div className="rounded-xl p-4 mb-6" style={{ background: 'rgba(122,31,43,0.06)', border: '1px solid rgba(122,31,43,0.1)' }}>
              <p className="text-sm font-medium" style={{ color: '#7A1F2B' }}>
                📋 {eventType === 'Other' ? (customType || 'Custom Event') : eventType} — {guestCount} guests
                {eventDate ? ` · ${formatEventDate(eventDate)}` : ''}
                {eventStartTime && eventEndTime ? ` · ${formatEventTimeRange(eventStartTime, eventEndTime)}` : ''}
              </p>
            </div>
          )}
          {error && (
            <div className="text-sm px-3 py-2 rounded-lg bg-red-50 text-red-700 border border-red-200 mb-4">{error}</div>
          )}
          <button
            onClick={handleContinue}
            className="w-full py-3.5 rounded-xl font-semibold text-white text-base transition-all btn-shine"
            style={{ background: '#7A1F2B' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#5C1520' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#7A1F2B' }}
          >
            Continue to Menu Selection →
          </button>
        </div>
      </main>
    </div>
  )
}
