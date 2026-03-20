'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  X,
  MapPin,
  Clock,
  Phone,
  Globe,
  ChevronRight,
  Navigation2,
  Building2,
  TreePine,
  Shield,
  AlertTriangle,
} from 'lucide-react'
import type { AirsoftField } from '@/lib/types'
import StarRating from './StarRating'

interface FieldSidePanelProps {
  field: AirsoftField | null
  distance?: number
  onClose: () => void
}

const typeIcons: Record<string, React.ReactNode> = {
  Indoor: <Building2 className="w-3 h-3" />,
  Outdoor: <TreePine className="w-3 h-3" />,
  MilSim: <Shield className="w-3 h-3" />,
  CQB: <Navigation2 className="w-3 h-3" />,
}

const typeColors: Record<string, string> = {
  Indoor: 'border-blue-500/50 text-blue-400',
  Outdoor: 'border-olive-light/50 text-olive-light',
  MilSim: 'border-orange/50 text-orange',
  CQB: 'border-red-500/50 text-red-400',
  Tournament: 'border-yellow-500/50 text-yellow-400',
  Woodland: 'border-green-700/50 text-green-500',
  'Night Ops': 'border-purple-500/50 text-purple-400',
  MOUT: 'border-orange/50 text-orange',
  default: 'border-border-bright text-text-secondary',
}

export default function FieldSidePanel({ field, distance, onClose }: FieldSidePanelProps) {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (field) {
      setPhotoIndex(0)
      setVisible(true)
    } else {
      setVisible(false)
    }
  }, [field])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())

  return (
    <>
      {/* Backdrop (mobile) */}
      {field && (
        <div
          className={`fixed inset-0 bg-black/60 z-30 md:hidden transition-opacity duration-300 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        ref={panelRef}
        className={`
          fixed z-40 bg-surface border-border overflow-hidden flex flex-col
          transition-transform duration-300 ease-in-out
          /* Mobile: slide up from bottom */
          bottom-0 left-0 right-0 h-[85vh] border-t rounded-t-2xl
          md:bottom-auto md:top-14 md:left-auto md:right-0 md:h-[calc(100vh-3.5rem)] md:w-[420px] md:border-t-0 md:border-l md:rounded-none
          ${visible && field ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'}
        `}
      >
        {field && (
          <>
            {/* Photo hero */}
            <div className="relative flex-shrink-0 h-52 md:h-56 bg-surface-2 overflow-hidden">
              <img
                key={field.photos[photoIndex]}
                src={field.photos[photoIndex]}
                alt={field.name}
                className="w-full h-full object-cover animate-fade-in-up"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-8 h-8 bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-border-bright transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Photo nav dots */}
              {field.photos.length > 1 && (
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                  {field.photos.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPhotoIndex(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        i === photoIndex ? 'bg-orange w-4' : 'bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Photo thumbs */}
              {field.photos.length > 1 && (
                <div className="absolute bottom-0 left-0 right-0 flex gap-1 p-2 overflow-x-auto">
                  {field.photos.map((photo, i) => (
                    <button
                      key={i}
                      onClick={() => setPhotoIndex(i)}
                      className={`flex-shrink-0 w-10 h-10 overflow-hidden border transition-all ${
                        i === photoIndex
                          ? 'border-orange opacity-100'
                          : 'border-border opacity-60 hover:opacity-90'
                      }`}
                    >
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto">
              {/* Header info */}
              <div className="p-4 border-b border-border">
                {/* Field type tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {field.fieldTypes.slice(0, 3).map((type) => (
                    <span
                      key={type}
                      className={`field-tag flex items-center gap-1 ${
                        typeColors[type] || typeColors.default
                      }`}
                    >
                      {typeIcons[type]}
                      {type}
                    </span>
                  ))}
                </div>

                {field.status === 'verify-before-visiting' && (
                  <div className="flex items-center gap-1.5 mb-2 px-2 py-1.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-rajdhani">
                    <AlertTriangle className="w-3 h-3 flex-shrink-0" />
                    Verify before visiting — may have closed 2024
                  </div>
                )}
                <h2 className="font-bebas text-2xl tracking-wide text-text-primary mb-1">
                  {field.name}
                </h2>

                <p className="text-sm text-text-secondary font-rajdhani mb-3">
                  {field.shortDescription}
                </p>

                <StarRating
                  rating={field.rating}
                  reviewCount={field.reviewCount}
                  size="md"
                />

                {/* Distance + price */}
                <div className="flex items-center gap-4 mt-3">
                  {distance !== undefined && (
                    <div className="flex items-center gap-1.5 text-sm">
                      <Navigation2 className="w-3.5 h-3.5 text-orange" />
                      <span className="font-bold text-text-primary">
                        {distance.toFixed(1)} mi
                      </span>
                      <span className="text-text-muted">away</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-sm">
                    <span className="text-text-muted">Entry</span>
                    <span className="font-bold text-olive-light">{field.priceRange}</span>
                  </div>
                  {field.acres && (
                    <div className="flex items-center gap-1.5 text-sm">
                      <span className="font-bold text-text-primary">{field.acres}</span>
                      <span className="text-text-muted">acres</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Hours */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-3.5 h-3.5 text-olive-light" />
                  <span className="font-bebas tracking-wider text-sm text-text-secondary">
                    Hours of Operation
                  </span>
                </div>
                <div className="space-y-1.5">
                  {Object.entries(field.hours).map(([day, hours]) => {
                    const isToday = day.includes(today.slice(0, 3))
                    return (
                      <div
                        key={day}
                        className={`flex justify-between items-center text-sm ${
                          isToday ? 'text-text-primary' : 'text-text-secondary'
                        }`}
                      >
                        <span
                          className={`font-rajdhani font-600 ${
                            isToday ? 'text-orange' : ''
                          }`}
                        >
                          {day}
                          {isToday && (
                            <span className="ml-1.5 text-[10px] bg-orange text-background px-1 py-0.5 font-700 uppercase tracking-wider">
                              Today
                            </span>
                          )}
                        </span>
                        <span
                          className={`font-rajdhani ${
                            hours === 'Closed' ? 'text-text-muted' : ''
                          }`}
                        >
                          {hours}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Amenities */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-3.5 h-3.5 text-olive-light" />
                  <span className="font-bebas tracking-wider text-sm text-text-secondary">
                    Amenities
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {field.amenities.map((a) => (
                    <span
                      key={a}
                      className="text-xs bg-surface-2 border border-border text-text-secondary px-2 py-1 font-rajdhani"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-3.5 h-3.5 text-olive-light mt-0.5 flex-shrink-0" />
                  <span className="text-text-secondary font-rajdhani">
                    {field.address}, {field.city}, {field.state}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <Phone className="w-3.5 h-3.5 text-olive-light flex-shrink-0" />
                  <a
                    href={`tel:${field.phone}`}
                    className="text-text-secondary hover:text-text-primary font-rajdhani transition-colors"
                  >
                    {field.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <Globe className="w-3.5 h-3.5 text-olive-light flex-shrink-0" />
                  <span className="text-text-secondary font-rajdhani">{field.website}</span>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="p-4 pt-0 flex gap-2">
                <Link
                  href={`/fields/${field.id}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-olive hover:bg-olive-light text-text-primary font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical-sm transition-colors"
                >
                  Full Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${field.lat},${field.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-surface-2 hover:bg-surface-3 border border-border hover:border-border-bright text-text-primary font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical-sm transition-colors"
                >
                  <Navigation2 className="w-4 h-4 text-orange" />
                  Directions
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
