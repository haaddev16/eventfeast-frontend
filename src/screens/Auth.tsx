'use client'

import { useState } from 'react'
import type { SharedProps } from '../types'
import { sanitizeEmail, sanitizeText } from '@/lib/sanitize'
import { ApiError } from '@/lib/api'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'
import Logo from '@/components/Logo'
import PartyLights from '@/components/PartyLights'

interface AuthProps extends SharedProps {
  onAuth: (input: { mode: 'login' | 'signup'; name: string; email: string; password: string }) => Promise<void>
}

export default function Auth({ navigate, darkMode, onAuth }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const cleanName = sanitizeText(name)
    const cleanEmail = sanitizeEmail(email)
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return }
    if (mode === 'signup' && password !== confirmPassword) { setError('Passwords do not match.'); return }
    if (mode === 'signup' && !cleanName) { setError('Please enter your name.'); return }
    if (!cleanEmail || !cleanEmail.includes('@')) { setError('Please enter a valid email.'); return }

    setLoading(true)
    try {
      await onAuth({ mode, name: cleanName, email: cleanEmail, password })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const bg = darkMode ? '#120608' : '#F7F1E6'
  const cardBg = darkMode ? '#1E0B10' : '#FFFCF6'
  const textColor = darkMode ? '#F5EDD8' : '#1A0A0D'
  const mutedColor = darkMode ? '#9B7070' : '#8B6370'
  const borderColor = darkMode ? 'rgba(212,169,62,0.2)' : 'rgba(180,130,50,0.18)'
  const inputBg = darkMode ? '#2A0F14' : '#FFFDF8'

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative" style={{ background: bg }}>
      {/* Decorative background */}
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, rgba(212,169,62,0.08) 0%, transparent 70%)' }}
      />
      <PartyLights on />
      <FestiveAtmosphere density="soft" />

      {/* Back to landing */}
      <button
        onClick={() => navigate('landing')}
        className="absolute top-6 left-6 flex items-center gap-2 text-sm font-medium transition-opacity opacity-70 hover:opacity-100"
        style={{ color: mutedColor }}
      >
        ← Back
      </button>

      <div
        className="relative w-full max-w-md rounded-3xl shadow-2xl border p-8 animate-scale-in gold-ring z-10"
        style={{ background: cardBg, borderColor, color: textColor }}
      >
        {/* Logo */}
        <div className="text-center mb-8 flex flex-col items-center">
          <Logo variant={darkMode ? 'onDark' : 'onLight'} size="lg" stacked />
          <p className="text-sm mt-3" style={{ color: mutedColor }}>Your event planning companion</p>
        </div>

        {/* Mode toggle */}
        <div
          className="flex rounded-xl p-1 mb-6"
          style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : '#EFE4CF' }}
        >
          {(['login', 'signup'] as const).map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setError('') }}
              className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: mode === m ? '#7A1F2B' : 'transparent',
                color: mode === m ? 'white' : mutedColor,
              }}
            >
              {m === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <FormField
              label="Full Name"
              type="text"
              value={name}
              onChange={setName}
              placeholder="e.g. Aisha Khan"
              inputBg={inputBg}
              borderColor={borderColor}
              textColor={textColor}
            />
          )}
          <FormField
            label="Email Address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            inputBg={inputBg}
            borderColor={borderColor}
            textColor={textColor}
          />
          <div className="relative">
            <FormField
              label="Password"
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={setPassword}
              placeholder="Min. 8 characters"
              inputBg={inputBg}
              borderColor={borderColor}
              textColor={textColor}
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 text-lg"
              style={{ color: mutedColor }}
            >
              {showPass ? '🙈' : '👁️'}
            </button>
            <p className="text-xs mt-1 pl-1" style={{ color: mutedColor }}>Must be at least 8 characters</p>
          </div>
          {mode === 'signup' && (
            <FormField
              label="Confirm Password"
              type={showPass ? 'text' : 'password'}
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Re-enter password"
              inputBg={inputBg}
              borderColor={borderColor}
              textColor={textColor}
            />
          )}

          {error && (
            <div className="text-sm px-3 py-2 rounded-lg bg-red-50 text-red-700 border border-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white transition-all mt-2 relative overflow-hidden btn-shine"
            style={{ background: loading ? '#9B3040' : '#7A1F2B' }}
            onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#5C1520' }}
            onMouseLeave={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#7A1F2B' }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                {mode === 'login' ? 'Signing in…' : 'Creating account…'}
              </span>
            ) : (
              mode === 'login' ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>

        <p className="text-center text-xs mt-6" style={{ color: mutedColor }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
            className="font-medium underline"
            style={{ color: '#D4A93E' }}
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}

function FormField({
  label, type, value, onChange, placeholder, inputBg, borderColor, textColor,
}: {
  label: string; type: string; value: string; onChange: (v: string) => void;
  placeholder: string; inputBg: string; borderColor: string; textColor: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#8B6370' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="w-full px-3 py-3 rounded-xl border text-sm gold-focus"
        style={{ background: inputBg, borderColor, color: textColor }}
      />
    </div>
  )
}
