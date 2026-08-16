'use client'

import { useState } from 'react'
import type { SharedProps } from '../types'
import Logo from '@/components/Logo'

interface AppNavbarProps extends SharedProps {
  onNewPlan: () => void
  activePage?: 'dashboard' | 'plan'
}

export default function AppNavbar({ navigate, userName, onLogout, onNewPlan, activePage }: AppNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 border-b nav-gold-line"
      style={{ background: '#7A1F2B', borderColor: 'rgba(212,169,62,0.25)' }}
    >
      <button
        onClick={() => navigate('dashboard')}
        className="flex items-center"
        aria-label="EventFeast dashboard"
      >
        <Logo variant="onDark" size="md" />
      </button>

      <div className="hidden md:flex items-center gap-1">
        <NavBtn
          active={activePage === 'dashboard'}
          onClick={() => navigate('dashboard')}
          label="Dashboard"
        />
        <NavBtn
          active={activePage === 'plan'}
          onClick={onNewPlan}
          label="+ New Plan"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium text-white"
            style={{ background: 'rgba(255,255,255,0.15)' }}
          >
            <span className="w-6 h-6 rounded-full bg-gold-light flex items-center justify-center text-xs font-bold text-maroon">
              {userName ? userName[0].toUpperCase() : 'U'}
            </span>
            <span className="hidden sm:inline">{userName || 'Account'}</span>
            <span className="text-xs opacity-60">▾</span>
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-44 rounded-xl shadow-xl border overflow-hidden"
              style={{ background: 'white', borderColor: 'rgba(212,169,62,0.2)' }}
            >
              <div className="px-3 py-2 border-b text-xs text-ink-muted" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                Signed in as<br />
                <span className="font-medium text-ink">{userName}</span>
              </div>
              <button
                onClick={() => { setMenuOpen(false); navigate('dashboard') }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-cream transition-colors"
              >
                My Plans
              </button>
              <button
                onClick={() => { setMenuOpen(false); onLogout() }}
                className="w-full text-left px-3 py-2 text-sm text-maroon font-medium hover:bg-red-50 transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden w-8 h-8 flex items-center justify-center text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>
    </nav>
  )
}

function NavBtn({ label, active, onClick }: { label: string; active?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
      style={{
        background: active ? 'rgba(212,169,62,0.22)' : 'transparent',
        color: active ? '#D4A93E' : 'rgba(255,255,255,0.8)',
      }}
      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)' }}
      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
    >
      {label}
    </button>
  )
}
