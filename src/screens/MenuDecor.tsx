'use client'

import { useState, useRef } from 'react'
import type { SharedProps, EventConfig, SelectedItem, DecorPackage } from '../types'
import AppNavbar from '../components/AppNavbar'
import { useCatalog } from '@/lib/catalog-context'
import { sanitizeText } from '@/lib/sanitize'
import Logo from '@/components/Logo'
import { servingCost, servingLabel, servingPriceLabel } from '@/lib/serving'
import { formatEventDate } from '@/lib/dates'
import PartyLights from '@/components/PartyLights'
import FestiveAtmosphere from '@/components/FestiveAtmosphere'

interface MenuDecorProps extends SharedProps {
  event: EventConfig
  onDone: (ev: EventConfig) => void
  onBack: () => void
  onNewPlan: () => void
}

export default function MenuDecor({
  navigate, darkMode, toggleDarkMode, isLoggedIn, userName, onLogout,
  event, onDone, onBack, onNewPlan,
}: MenuDecorProps) {
  const catalog = useCatalog()
  const MENU_CATALOG = catalog.items
  const CATEGORIES = catalog.categories
  const DECOR_PACKAGES = catalog.decorPackages
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0])
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>(event.selectedItems || [])
  const [decorPackage, setDecorPackage] = useState<DecorPackage>(event.decorPackage || 'none')
  const [trayBadge, setTrayBadge] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [customItem, setCustomItem] = useState({ name: '', qty: '', unit: 'g', price: '' })
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [flavorPicks, setFlavorPicks] = useState<Record<string, string[]>>({})
  const trayRef = useRef<HTMLDivElement>(null)

  const bg = darkMode ? '#120608' : '#F7F1E6'
  const cardBg = darkMode ? '#1E0B10' : '#FFFCF6'
  const textColor = darkMode ? '#F5EDD8' : '#1A0A0D'
  const mutedColor = darkMode ? '#9B7070' : '#8B6370'
  const borderColor = darkMode ? 'rgba(212,169,62,0.15)' : 'rgba(180,130,50,0.18)'
  const inputBg = darkMode ? '#2A0F14' : '#FFFDF8'
  const sectionBg = darkMode ? '#160A0D' : '#FBF7EE'

  const catalogInCategory = MENU_CATALOG.filter(i => i.category === activeCategory)
  const isAdded = (id: string) => selectedItems.some(s => s.id === id)

  const addItem = (item: SelectedItem) => {
    if (isAdded(item.id)) return
    const flavors = item.flavors?.length ? (flavorPicks[item.id]?.length ? flavorPicks[item.id] : [item.flavors[0]]) : []
    setSelectedItems(prev => [...prev, { ...item, flavor: flavors.join(', ') || undefined }])
    setTrayBadge(true)
    setTimeout(() => setTrayBadge(false), 400)
  }

  const toggleFlavor = (itemId: string, flavor: string) => {
    setFlavorPicks(prev => {
      const current = prev[itemId] || []
      const next = current.includes(flavor) ? current.filter(f => f !== flavor) : [...current, flavor]
      return { ...prev, [itemId]: next }
    })
    setSelectedItems(prev => prev.map(i => {
      if (i.id !== itemId) return i
      const current = (i.flavor ? i.flavor.split(', ') : []).filter(Boolean)
      const next = current.includes(flavor) ? current.filter(f => f !== flavor) : [...current, flavor]
      return { ...i, flavor: next.join(', ') || undefined }
    }))
  }

  const removeItem = (id: string) => setSelectedItems(prev => prev.filter(i => i.id !== id))

  const updateItem = (id: string, field: 'perPersonQty' | 'perPersonPrice', val: number) => {
    setSelectedItems(prev => prev.map(i => i.id === id ? { ...i, [field]: val } : i))
  }

  const addCustomItem = () => {
    if (!sanitizeText(customItem.name) || !customItem.price) return
    const id = `custom-${Date.now()}`
    setSelectedItems(prev => [...prev, {
      id, name: sanitizeText(customItem.name), category: 'Custom',
      unit: sanitizeText(customItem.unit) || 'g', perPersonQty: parseFloat(customItem.qty) || 1,
      perPersonPrice: parseFloat(customItem.price) || 0, isCustom: true,
    }])
    setCustomItem({ name: '', qty: '', unit: 'g', price: '' })
    setShowCustomForm(false)
    setTrayBadge(true)
    setTimeout(() => setTrayBadge(false), 400)
  }

  const totalFoodCost = selectedItems.reduce((s, i) => s + servingCost(i, event.guestCount), 0)
  const decorCost = decorPackage !== 'none' ? DECOR_PACKAGES[decorPackage].price : 0
  const grandEstimate = totalFoodCost + decorCost

  return (
    <div className="min-h-screen relative" style={{ background: bg, color: textColor }}>
      <PartyLights on />
      <FestiveAtmosphere density="soft" />
      <AppNavbar
        navigate={navigate} darkMode={darkMode} toggleDarkMode={toggleDarkMode}
        isLoggedIn={isLoggedIn} userName={userName} onLogout={onLogout}
        onNewPlan={onNewPlan} activePage="plan"
      />

      <div className="pt-16 flex flex-col lg:flex-row min-h-screen">
        {/* Left: Catalog */}
        <div className="flex-1 overflow-y-auto pb-24 lg:pb-8">
          {/* Header */}
          <div className="px-6 py-6 border-b" style={{ borderColor }}>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-1">
                <button onClick={onBack} className="text-sm" style={{ color: mutedColor }}>← Back</button>
                <span style={{ color: mutedColor }}>·</span>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(212,169,62,0.15)', color: '#D4A93E' }}
                >
                  Step 3 of 4
                </span>
              </div>
              <h1 className="font-serif text-2xl font-bold mt-2" style={{ color: '#7A1F2B' }}>
                Menu & Decor — {event.eventType}
              </h1>
              <p className="text-sm mt-1" style={{ color: mutedColor }}>
                {event.guestCount} guests{event.eventDate ? ` · ${formatEventDate(event.eventDate)}` : ''} · All prices are estimates
              </p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="px-6 pt-5">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 max-w-3xl">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={{
                    background: activeCategory === cat ? '#7A1F2B' : (darkMode ? 'rgba(255,255,255,0.07)' : '#EDE4D2'),
                    color: activeCategory === cat ? 'white' : textColor,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Item Cards */}
          <div className="px-6 py-4 max-w-3xl">
            <div className="grid sm:grid-cols-2 gap-3">
              {catalogInCategory.map((item, idx) => {
                const added = isAdded(item.id)
                const price = servingPriceLabel(item)
                const picked = flavorPicks[item.id] || (selectedItems.find(s => s.id === item.id)?.flavor?.split(', ').filter(Boolean) ?? [])
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 transition-all animate-fade-up stagger-${Math.min(idx + 1, 6)} card-lift`}
                    style={{
                      background: added ? (darkMode ? 'rgba(212,169,62,0.08)' : '#F8EFD4') : cardBg,
                      borderColor: added ? '#D4A93E' : borderColor,
                    }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-sm">{item.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: mutedColor }}>
                          {servingLabel(item)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold" style={{ color: '#7A1F2B' }}>
                          Rs {price.amount.toLocaleString()}
                        </p>
                        <p className="text-xs" style={{ color: mutedColor }}>{price.suffix}</p>
                      </div>
                    </div>
                    {item.flavors && item.flavors.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {item.flavors.map(flavor => {
                          const on = picked.includes(flavor)
                          return (
                            <button
                              key={flavor}
                              type="button"
                              onClick={() => toggleFlavor(item.id, flavor)}
                              className="text-[11px] px-2.5 py-1 rounded-full border font-medium transition-all"
                              style={{
                                background: on ? '#7A1F2B' : 'transparent',
                                color: on ? 'white' : textColor,
                                borderColor: on ? '#7A1F2B' : borderColor,
                              }}
                            >
                              {flavor}
                            </button>
                          )
                        })}
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <p className="text-xs" style={{ color: mutedColor }}>
                        Total: <span className="font-semibold" style={{ color: textColor }}>
                          Rs {servingCost(item, event.guestCount).toLocaleString()}
                        </span>
                      </p>
                      <button
                        onClick={() => added ? removeItem(item.id) : addItem(item)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all"
                        style={{
                          background: added ? 'rgba(212,169,62,0.15)' : '#7A1F2B',
                          color: added ? '#D4A93E' : 'white',
                        }}
                      >
                        {added ? '✓ Added' : '+ Add'}
                      </button>
                    </div>
                  </div>
                )
              })}

              {/* Custom Item Card */}
              {activeCategory === CATEGORIES[CATEGORIES.length - 1] || true ? (
                <div
                  className="rounded-2xl border-2 border-dashed p-4 animate-fade-up col-span-full"
                  style={{ borderColor }}
                >
                  {!showCustomForm ? (
                    <button
                      onClick={() => setShowCustomForm(true)}
                      className="w-full text-sm font-medium flex items-center justify-center gap-2 py-2"
                      style={{ color: mutedColor }}
                    >
                      <span className="text-xl">+</span>
                      Add a Custom Item
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold mb-2" style={{ color: '#7A1F2B' }}>Custom Item</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          placeholder="Item name"
                          value={customItem.name}
                          onChange={e => setCustomItem(p => ({ ...p, name: e.target.value }))}
                          className="col-span-2 px-3 py-2 rounded-xl border text-sm gold-focus"
                          style={{ background: inputBg, borderColor, color: textColor }}
                        />
                        <input
                          placeholder="Qty per person"
                          type="number"
                          value={customItem.qty}
                          onChange={e => setCustomItem(p => ({ ...p, qty: e.target.value }))}
                          className="px-3 py-2 rounded-xl border text-sm gold-focus"
                          style={{ background: inputBg, borderColor, color: textColor }}
                        />
                        <select
                          value={customItem.unit}
                          onChange={e => setCustomItem(p => ({ ...p, unit: e.target.value }))}
                          className="px-3 py-2 rounded-xl border text-sm gold-focus"
                          style={{ background: inputBg, borderColor, color: textColor }}
                        >
                          {['g', 'kg', 'ml', 'L', 'pcs', 'unit', 'cup', 'bottle'].map(u => (
                            <option key={u} value={u}>{u}</option>
                          ))}
                        </select>
                        <input
                          placeholder="Price/person (Rs)"
                          type="number"
                          value={customItem.price}
                          onChange={e => setCustomItem(p => ({ ...p, price: e.target.value }))}
                          className="col-span-2 px-3 py-2 rounded-xl border text-sm gold-focus"
                          style={{ background: inputBg, borderColor, color: textColor }}
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={addCustomItem}
                          className="flex-1 py-2 rounded-xl text-sm font-semibold text-white"
                          style={{ background: '#7A1F2B' }}
                        >
                          Add Item
                        </button>
                        <button
                          onClick={() => setShowCustomForm(false)}
                          className="px-4 py-2 rounded-xl text-sm border"
                          style={{ borderColor, color: mutedColor }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          {/* Decor Section */}
          <div className="px-6 py-4 max-w-3xl">
            <div
              className="rounded-3xl border p-6"
              style={{ background: cardBg, borderColor }}
            >
              <h2 className="font-serif text-xl font-bold mb-1" style={{ color: '#7A1F2B' }}>
                🎪 Decor & Stage Package
              </h2>
              <p className="text-sm mb-5" style={{ color: mutedColor }}>
                Optional flat-cost per event — not per guest
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                {/* None option */}
                <button
                  onClick={() => setDecorPackage('none')}
                  className="rounded-2xl border p-4 text-left transition-all"
                  style={{
                    background: decorPackage === 'none' ? (darkMode ? 'rgba(255,255,255,0.06)' : '#EFE4CF') : cardBg,
                    borderColor: decorPackage === 'none' ? '#7A1F2B' : borderColor,
                  }}
                >
                  <p className="text-2xl mb-2">🚫</p>
                  <p className="font-semibold text-sm">No Decor</p>
                  <p className="text-xs mt-1" style={{ color: mutedColor }}>Catering only</p>
                </button>

                {(Object.entries(DECOR_PACKAGES) as [DecorPackage, typeof DECOR_PACKAGES.basic][]).map(([key, pkg]) => (
                  <button
                    key={key}
                    onClick={() => setDecorPackage(key)}
                    className="rounded-2xl border p-4 text-left transition-all"
                    style={{
                      background: decorPackage === key ? (darkMode ? 'rgba(212,169,62,0.1)' : '#F8EFD4') : cardBg,
                      borderColor: decorPackage === key ? '#D4A93E' : borderColor,
                      boxShadow: decorPackage === key ? '0 0 0 3px rgba(212,169,62,0.12)' : undefined,
                    }}
                  >
                    {decorPackage === key && (
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-2xl">{pkg.icon}</span>
                        <span className="text-xs font-semibold text-gold-light">✓ Selected</span>
                      </div>
                    )}
                    {decorPackage !== key && <p className="text-2xl mb-1">{pkg.icon}</p>}
                    <p className="font-semibold text-sm">{pkg.label}</p>
                    <p className="text-xs font-bold mt-0.5" style={{ color: '#D4A93E' }}>{pkg.range}</p>
                    <p className="text-xs mt-1 leading-snug" style={{ color: mutedColor }}>{pkg.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Selections Tray */}
        <div
          ref={trayRef}
          className="lg:w-80 xl:w-96 flex-shrink-0 border-t lg:border-t-0 lg:border-l sticky bottom-0 lg:top-16 lg:h-[calc(100vh-4rem)] flex flex-col"
          style={{ background: darkMode ? '#1A0810' : '#F3EAD8', borderColor }}
        >
          {/* Tray header */}
          <div className="p-4 border-b" style={{ borderColor }}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm">Your Selections</h3>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${trayBadge ? 'badge-bounce' : ''}`}
                style={{ background: '#7A1F2B', color: 'white' }}
              >
                {selectedItems.length}
              </div>
            </div>
            <p className="text-xs mt-1" style={{ color: mutedColor }}>
              {event.guestCount} guests · {event.eventType}
              {event.eventDate ? ` · ${formatEventDate(event.eventDate)}` : ''}
            </p>
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {selectedItems.length === 0 && (
              <div className="text-center py-10">
                <div className="flex justify-center mb-3 animate-float">
                  <Logo variant={darkMode ? 'onDark' : 'onLight'} size="lg" wordmark={false} animated={false} />
                </div>
                <p className="text-sm" style={{ color: mutedColor }}>No items added yet</p>
                <p className="text-xs mt-1" style={{ color: mutedColor }}>Browse the menu and tap Add</p>
              </div>
            )}
            {selectedItems.map(item => (
              <div
                key={item.id}
                className="rounded-xl border p-3"
                style={{ background: cardBg, borderColor }}
              >
                <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-semibold leading-tight">{item.name}</p>
                    {item.flavor && (
                      <p className="text-[11px] mt-0.5" style={{ color: mutedColor }}>{item.flavor}</p>
                    )}
                  <button onClick={() => removeItem(item.id)} className="text-xs ml-2" style={{ color: '#9B3040' }}>✕</button>
                </div>
                {editingId === item.id ? (
                  <div className="space-y-1.5">
                    <div className="flex gap-1.5 items-center">
                      <span className="text-xs" style={{ color: mutedColor }}>Qty</span>
                      <input
                        type="number"
                        value={item.perPersonQty}
                        onChange={e => updateItem(item.id, 'perPersonQty', parseFloat(e.target.value) || 0)}
                        className="flex-1 px-2 py-1 rounded-lg border text-xs gold-focus"
                        style={{ background: inputBg, borderColor, color: textColor }}
                      />
                      <span className="text-xs" style={{ color: mutedColor }}>{item.unit}/person</span>
                    </div>
                    <div className="flex gap-1.5 items-center">
                      <span className="text-xs" style={{ color: mutedColor }}>Rs</span>
                      <input
                        type="number"
                        value={item.perPersonPrice}
                        onChange={e => updateItem(item.id, 'perPersonPrice', parseFloat(e.target.value) || 0)}
                        className="flex-1 px-2 py-1 rounded-lg border text-xs gold-focus"
                        style={{ background: inputBg, borderColor, color: textColor }}
                      />
                      <span className="text-xs" style={{ color: mutedColor }}>/person</span>
                    </div>
                    <button
                      onClick={() => setEditingId(null)}
                      className="w-full text-xs py-1 rounded-lg font-medium"
                      style={{ background: 'rgba(212,169,62,0.15)', color: '#D4A93E' }}
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: mutedColor }}>
                      Rs {servingCost(item, event.guestCount).toLocaleString()}
                    </span>
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="text-xs"
                      style={{ color: '#D4A93E' }}
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>
            ))}

            {decorPackage !== 'none' && (
              <div
                className="rounded-xl border p-3"
                style={{ background: 'rgba(212,169,62,0.08)', borderColor: 'rgba(212,169,62,0.3)' }}
              >
                <p className="text-xs font-semibold">{DECOR_PACKAGES[decorPackage].label} Decor Package</p>
                <p className="text-xs mt-0.5" style={{ color: '#D4A93E' }}>
                  Rs {DECOR_PACKAGES[decorPackage].price.toLocaleString()} (flat)
                </p>
              </div>
            )}
          </div>

          {/* Running total + CTA */}
          <div className="p-4 border-t" style={{ borderColor }}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium" style={{ color: mutedColor }}>Food subtotal</span>
              <span className="text-sm font-bold">Rs {totalFoodCost.toLocaleString()}</span>
            </div>
            {decorPackage !== 'none' && (
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium" style={{ color: mutedColor }}>Decor</span>
                <span className="text-sm font-bold">Rs {decorCost.toLocaleString()}</span>
              </div>
            )}
            <div className="h-px my-2" style={{ background: borderColor }} />
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold" style={{ color: '#7A1F2B' }}>Estimate</span>
              <span className="text-lg font-bold" style={{ color: '#7A1F2B' }}>
                Rs {grandEstimate.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => onDone({ ...event, selectedItems, decorPackage })}
              disabled={selectedItems.length === 0}
              className="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed animate-pulse-gold btn-shine"
              style={{ background: '#7A1F2B' }}
              onMouseEnter={e => { if (selectedItems.length > 0) (e.currentTarget as HTMLButtonElement).style.background = '#5C1520' }}
              onMouseLeave={e => { if (selectedItems.length > 0) (e.currentTarget as HTMLButtonElement).style.background = '#7A1F2B' }}
            >
              Calculate Estimate →
            </button>
            <p className="text-xs text-center mt-2" style={{ color: mutedColor }}>
              All figures are estimates. Verify with caterer.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
