'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  CalendarDays,
  Users,
  MapPin,
  Clock,
  Filter,
  ChevronRight,
  Zap,
  Shield,
  ExternalLink,
  AlertTriangle,
  RefreshCw,
  Gift,
} from 'lucide-react'
import { mockEvents, mockFields } from '@/lib/mockData'
import type { AirsoftEvent, EventType } from '@/lib/types'

// ─── Config ──────────────────────────────────────────────────────────────────

const EVENT_TYPES: EventType[] = ['MilSim', 'Night Op', 'RPG', 'Swap Meet', 'Special Ops', 'Open Play']

const TYPE_STYLE: Record<EventType, { border: string; text: string; bg: string; pill: string }> = {
  MilSim:       { border: 'border-orange/50',    text: 'text-orange',    bg: 'bg-orange',    pill: 'border-orange/40 text-orange bg-orange/5' },
  'Night Op':   { border: 'border-purple-500/50', text: 'text-purple-400', bg: 'bg-purple-600', pill: 'border-purple-500/40 text-purple-400 bg-purple-500/5' },
  RPG:          { border: 'border-cyan-500/50',   text: 'text-cyan-400',  bg: 'bg-cyan-600',  pill: 'border-cyan-500/40 text-cyan-400 bg-cyan-500/5' },
  'Swap Meet':  { border: 'border-yellow-500/50', text: 'text-yellow-400', bg: 'bg-yellow-600', pill: 'border-yellow-500/40 text-yellow-400 bg-yellow-500/5' },
  'Special Ops':{ border: 'border-red-500/50',    text: 'text-red-400',   bg: 'bg-red-600',   pill: 'border-red-500/40 text-red-400 bg-red-500/5' },
  'Open Play':  { border: 'border-olive-light/50', text: 'text-olive-light', bg: 'bg-olive',  pill: 'border-olive-light/40 text-olive-light bg-olive/5' },
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(dateStr: string): { day: string; month: string; year: string; full: string } | null {
  if (dateStr === 'TBD') return null
  const d = new Date(dateStr + 'T12:00:00') // noon UTC to avoid timezone day shifts
  return {
    day: String(d.getDate()),
    month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    year: String(d.getFullYear()),
    full: d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }),
  }
}

function isPast(dateStr: string): boolean {
  if (dateStr === 'TBD') return false
  return new Date(dateStr + 'T23:59:59') < new Date()
}

// ─── Event Card ──────────────────────────────────────────────────────────────

function EventCard({ event }: { event: AirsoftEvent }) {
  const style = TYPE_STYLE[event.type]
  const parsed = formatDate(event.date)
  const past = isPast(event.date)

  const hasCap = event.maxPlayers != null
  const hasReg = event.currentPlayers != null && hasCap
  const fillPct = hasReg ? (event.currentPlayers! / event.maxPlayers!) * 100 : 0
  const spotsLeft = hasReg ? event.maxPlayers! - event.currentPlayers! : null
  const almostFull = spotsLeft !== null && spotsLeft <= 20 && spotsLeft > 0
  const isFull = spotsLeft !== null && spotsLeft <= 0

  const isFree = event.price === 'FREE'
  const isTBA = !event.price || event.price === 'TBA'

  return (
    <article className={`bg-surface border hover:border-olive-light transition-all duration-200 overflow-hidden group flex flex-col clip-tactical ${past ? 'opacity-50 grayscale' : 'border-border'}`}>
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-surface-2 flex-shrink-0">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

        {/* Type badge */}
        <div className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-rajdhani font-700 tracking-widest uppercase text-white ${style.bg} flex items-center gap-1.5`}>
          {event.recurring && <RefreshCw className="w-2.5 h-2.5" />}
          {event.type}
        </div>

        {/* Date badge */}
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm border border-border px-2 py-1 text-center min-w-[3rem]">
          {parsed ? (
            <>
              <div className="font-bebas text-xl leading-none text-orange">{parsed.day}</div>
              <div className="text-[10px] font-rajdhani font-700 uppercase tracking-widest text-text-muted">{parsed.month}</div>
              {parsed.year !== '2026' && (
                <div className="text-[9px] font-rajdhani text-text-muted">{parsed.year}</div>
              )}
            </>
          ) : (
            <>
              <div className="font-bebas text-base leading-none text-text-muted">TBD</div>
              <div className="text-[10px] font-rajdhani uppercase tracking-widest text-text-muted">Date</div>
            </>
          )}
        </div>

        {past && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="font-bebas text-xl tracking-widest text-white/60 border border-white/20 px-3 py-1">Completed</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className={`font-bebas text-xl tracking-wide mb-1 group-hover:${style.text} transition-colors text-text-primary`}>
            {event.title}
          </h3>

          <div className="flex items-center gap-1.5 mb-1">
            <MapPin className="w-3 h-3 text-olive-light flex-shrink-0" />
            <Link
              href={`/fields/${event.fieldId}`}
              className="text-xs text-text-secondary hover:text-olive-light font-rajdhani transition-colors truncate"
            >
              {event.fieldName}
            </Link>
          </div>

          {parsed && (
            <div className="flex items-center gap-1.5 mb-3">
              <Clock className="w-3 h-3 text-text-muted flex-shrink-0" />
              <span className="text-xs text-text-muted font-rajdhani">
                {event.time ? `${parsed.full} · ${event.time}` : parsed.full}
              </span>
            </div>
          )}
          {!parsed && event.time && (
            <div className="flex items-center gap-1.5 mb-3">
              <Clock className="w-3 h-3 text-text-muted flex-shrink-0" />
              <span className="text-xs text-text-muted font-rajdhani">{event.time}</span>
            </div>
          )}

          <p className="text-sm text-text-secondary font-rajdhani leading-relaxed line-clamp-3 mb-4">
            {event.description}
          </p>
        </div>

        {/* Meta footer */}
        <div className="space-y-3 border-t border-border pt-3">
          {/* Price + players row */}
          <div className="flex items-center justify-between text-xs font-rajdhani">
            <div className="flex items-center gap-1.5">
              {hasCap && (
                <div className="flex items-center gap-1 text-text-muted">
                  <Users className="w-3.5 h-3.5" />
                  <span>
                    {hasReg && (
                      <span className={almostFull ? 'text-orange font-bold' : 'text-text-secondary'}>
                        {event.currentPlayers}/
                      </span>
                    )}
                    <span>{event.maxPlayers} players</span>
                  </span>
                </div>
              )}
            </div>
            <div>
              {isFree ? (
                <span className="flex items-center gap-1 text-olive-light font-bold">
                  <Gift className="w-3.5 h-3.5" />
                  FREE
                </span>
              ) : isTBA ? (
                <span className="text-text-muted">Price TBA</span>
              ) : (
                <span className="text-olive-light font-bold">{event.price}</span>
              )}
            </div>
          </div>

          {/* Fill bar */}
          {hasReg && (
            <div>
              <div className="flex justify-between text-[10px] font-rajdhani mb-1">
                <span className="text-text-muted">Registration</span>
                {isFull ? (
                  <span className="text-red-400 font-700 uppercase">Full</span>
                ) : almostFull ? (
                  <span className="text-orange font-700 animate-pulse-dot">{spotsLeft} spots left</span>
                ) : (
                  <span className="text-text-muted">{spotsLeft} open</span>
                )}
              </div>
              <div className="h-1 bg-surface-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${isFull ? 'bg-red-500' : almostFull ? 'bg-orange' : 'bg-olive'}`}
                  style={{ width: `${Math.min(fillPct, 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* CTA button */}
          {event.signupUrl ? (
            <a
              href={event.signupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-2.5 font-rajdhani font-700 text-xs tracking-widest uppercase transition-colors flex items-center justify-center gap-2 clip-tactical-sm ${
                past || isFull
                  ? 'bg-surface-3 text-text-muted pointer-events-none'
                  : `bg-olive hover:bg-olive-light text-text-primary`
              }`}
            >
              {past ? 'Completed' : isFull ? 'Waitlist' : (
                <>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.5} />
                  {isFree ? 'Learn More' : 'Register Now'}
                </>
              )}
            </a>
          ) : (
            <div className="w-full py-2.5 bg-surface-2 border border-border text-text-muted font-rajdhani font-700 text-xs tracking-widest uppercase flex items-center justify-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              Details Coming Soon
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function EventsPage() {
  const [activeType, setActiveType] = useState<EventType | 'All'>('All')
  const [activeField, setActiveField] = useState<string>('All')

  // Only show fields that have events
  const fieldsWithEvents = useMemo(() => {
    const ids = [...new Set(mockEvents.map((e) => e.fieldId))]
    return ids.map((id) => mockFields.find((f) => f.id === id)).filter(Boolean) as typeof mockFields
  }, [])

  const filtered = useMemo(() => {
    return mockEvents.filter((e) => {
      const matchType = activeType === 'All' || e.type === activeType
      const matchField = activeField === 'All' || e.fieldId === activeField
      return matchType && matchField
    })
  }, [activeType, activeField])

  const upcomingCount = mockEvents.filter((e) => !isPast(e.date)).length
  const totalMaxPlayers = mockEvents.reduce((acc, e) => acc + (e.maxPlayers ?? 0), 0)

  return (
    <div className="min-h-screen bg-background pt-14">
      {/* Hero */}
      <div className="relative bg-surface border-b border-border overflow-hidden tactical-grid">
        <div className="absolute inset-0 bg-gradient-to-r from-olive/10 to-transparent" />
        <div className="absolute top-0 left-0 w-16 h-16 border-r border-b border-olive/20" />
        <div className="absolute top-0 right-0 w-16 h-16 border-l border-b border-olive/20" />

        <div className="relative max-w-screen-xl mx-auto px-4 md:px-8 py-10 md:py-14">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-5 bg-orange" />
            <span className="font-rajdhani font-700 text-xs tracking-[0.2em] uppercase text-text-muted">
              East Coast Airsoft
            </span>
          </div>
          <h1 className="font-bebas text-5xl md:text-6xl tracking-wide text-text-primary mb-3">
            Events & Ops
          </h1>
          <p className="text-text-secondary font-rajdhani max-w-xl leading-relaxed">
            MilSim campaigns, RPG operations, night games, and swap meets across NY, NJ &amp; VA.
            Slots fill fast — register before they&apos;re gone.
          </p>

          <div className="flex flex-wrap gap-8 mt-6">
            {[
              { label: 'Upcoming Events', value: upcomingCount },
              { label: 'Active Fields', value: fieldsWithEvents.length },
              { label: 'Total Player Slots', value: totalMaxPlayers > 0 ? totalMaxPlayers.toLocaleString() : '—' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-bebas text-3xl text-orange leading-none">{stat.value}</div>
                <div className="text-xs text-text-muted font-rajdhani uppercase tracking-wider mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-14 z-10 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          {/* Type filters */}
          <div className="flex items-center gap-2 overflow-x-auto py-2.5 border-b border-border/50">
            <div className="flex items-center gap-1.5 text-text-muted mr-0.5 flex-shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span className="text-xs font-rajdhani font-600 uppercase tracking-widest hidden sm:block">Type</span>
            </div>
            <button
              onClick={() => setActiveType('All')}
              className={`flex-shrink-0 px-3 py-1.5 text-xs font-rajdhani font-700 tracking-widest uppercase transition-colors clip-tactical-sm ${
                activeType === 'All'
                  ? 'bg-olive text-text-primary'
                  : 'bg-surface border border-border text-text-secondary hover:border-olive'
              }`}
            >
              All ({mockEvents.filter(e => activeField === 'All' || e.fieldId === activeField).length})
            </button>
            {EVENT_TYPES.map((type) => {
              const count = mockEvents.filter(
                (e) => e.type === type && (activeField === 'All' || e.fieldId === activeField),
              ).length
              if (count === 0) return null
              const s = TYPE_STYLE[type]
              return (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`flex-shrink-0 px-3 py-1.5 text-xs font-rajdhani font-700 tracking-widest uppercase transition-colors clip-tactical-sm border ${
                    activeType === type ? s.pill : 'border-border text-text-secondary bg-surface hover:border-border-bright'
                  }`}
                >
                  {type} ({count})
                </button>
              )
            })}
          </div>

          {/* Field filters */}
          <div className="flex items-center gap-2 overflow-x-auto py-2.5">
            <div className="flex items-center gap-1.5 text-text-muted mr-0.5 flex-shrink-0">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-xs font-rajdhani font-600 uppercase tracking-widest hidden sm:block">Field</span>
            </div>
            <button
              onClick={() => setActiveField('All')}
              className={`flex-shrink-0 px-3 py-1.5 text-xs font-rajdhani font-700 tracking-widest uppercase transition-colors clip-tactical-sm ${
                activeField === 'All'
                  ? 'bg-olive text-text-primary'
                  : 'bg-surface border border-border text-text-secondary hover:border-olive'
              }`}
            >
              All Fields
            </button>
            {fieldsWithEvents.map((field) => {
              const count = mockEvents.filter(
                (e) => e.fieldId === field.id && (activeType === 'All' || e.type === activeType),
              ).length
              if (count === 0) return null
              return (
                <button
                  key={field.id}
                  onClick={() => setActiveField(field.id)}
                  className={`flex-shrink-0 px-3 py-1.5 text-xs font-rajdhani font-700 tracking-widest uppercase transition-colors clip-tactical-sm whitespace-nowrap ${
                    activeField === field.id
                      ? 'bg-olive text-text-primary'
                      : 'bg-surface border border-border text-text-secondary hover:border-olive'
                  }`}
                >
                  {field.city}, {field.state} ({count})
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Stryker warning — shown if filtering to NJ area */}
      {(activeField === 'stryker-nj' || activeField === 'All') && false && (
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 pt-4">
          <div className="flex gap-2 p-3 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-rajdhani">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Stryker Airsoft NJ may have closed in mid-2024. Call ahead before visiting.</span>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-8">
        {/* Sorted: upcoming first, then past */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <Shield className="w-12 h-12 text-olive/30 mx-auto mb-4" />
            <p className="font-bebas text-2xl tracking-widest text-text-muted">No Events Found</p>
            <button
              onClick={() => { setActiveType('All'); setActiveField('All') }}
              className="mt-4 px-4 py-2 border border-border text-text-secondary hover:text-text-primary hover:border-olive font-rajdhani text-xs uppercase tracking-widest transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            {/* Upcoming */}
            {filtered.filter(e => !isPast(e.date)).length > 0 && (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-4 bg-orange" />
                  <span className="font-bebas tracking-widest text-text-secondary">Upcoming</span>
                  <div className="flex-1 h-px bg-border" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                  {filtered
                    .filter(e => !isPast(e.date))
                    .sort((a, b) => {
                      if (a.date === 'TBD') return 1
                      if (b.date === 'TBD') return -1
                      return new Date(a.date).getTime() - new Date(b.date).getTime()
                    })
                    .map((event) => <EventCard key={event.id} event={event} />)
                  }
                </div>
              </>
            )}

            {/* Past */}
            {filtered.filter(e => isPast(e.date)).length > 0 && (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-4 bg-border-bright" />
                  <span className="font-bebas tracking-widest text-text-muted">Past Events</span>
                  <div className="flex-1 h-px bg-border" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                  {filtered.filter(e => isPast(e.date)).map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* CTA */}
        <div className="mt-4 p-6 md:p-10 bg-surface border border-border relative overflow-hidden clip-tactical">
          <div className="absolute top-0 left-0 w-32 h-32 bg-olive/5 rounded-full -translate-x-16 -translate-y-16" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange/5 rounded-full translate-x-24 translate-y-24" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <CalendarDays className="w-5 h-5 text-orange" />
              <span className="font-bebas text-xl tracking-widest text-text-primary">
                Host Your Own Event
              </span>
            </div>
            <p className="text-text-secondary font-rajdhani mb-5 max-w-xl leading-relaxed">
              Running a MilSim op, RPG campaign, or swap meet? List it on Play Airsoft Now and
              reach thousands of active operators across the Northeast.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-orange hover:bg-orange-light text-background font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical-sm transition-colors">
                <Zap className="w-4 h-4" strokeWidth={2.5} />
                Submit an Event
              </button>
              <Link
                href="/"
                className="flex items-center gap-2 px-5 py-2.5 border border-border hover:border-olive text-text-secondary hover:text-text-primary font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical-sm transition-colors"
              >
                Find Fields
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
