'use client'

import { useState, useEffect, useMemo } from 'react'
import dynamic from 'next/dynamic'
import {
  Search,
  X,
  Navigation2,
  Building2,
  TreePine,
  ChevronRight,
} from 'lucide-react'
import { mockFields, haversineDistance } from '@/lib/mockData'
import type { AirsoftField } from '@/lib/types'
import FieldSidePanel from '@/components/FieldSidePanel'
import StarRating from '@/components/StarRating'

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-surface tactical-grid flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-olive border-t-orange rounded-full animate-spin" />
        <span className="font-bebas text-lg tracking-widest text-text-secondary">
          Loading Map...
        </span>
      </div>
    </div>
  ),
})

const FILTER_TYPES = ['All', 'Indoor', 'Outdoor', 'MilSim', 'CQB']

export default function HomePage() {
  const [selectedField, setSelectedField] = useState<AirsoftField | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => null,
      { timeout: 5000 },
    )
  }, [])

  const filteredFields = useMemo(() => {
    return mockFields.filter((field) => {
      const matchesSearch =
        !searchQuery ||
        field.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        field.city.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesFilter =
        activeFilter === 'All' || field.fieldTypes.includes(activeFilter)
      return matchesSearch && matchesFilter
    })
  }, [searchQuery, activeFilter])

  const getDistance = (field: AirsoftField) => {
    if (!userLocation) return undefined
    return haversineDistance(userLocation.lat, userLocation.lng, field.lat, field.lng)
  }

  const handleFieldSelect = (field: AirsoftField) => {
    setSelectedField((prev) => (prev?.id === field.id ? null : field))
  }

  return (
    <div className="fixed inset-0 pt-14 flex flex-col">
      {/* Search + Filter bar */}
      <div className="relative z-20 flex-shrink-0 bg-background/95 backdrop-blur-md border-b border-border px-3 py-2 flex items-center gap-2">
        <div className={`flex-1 flex items-center gap-2`}>
          <div
            className={`flex-1 items-center gap-2 bg-surface border border-border focus-within:border-olive transition-colors ${
              showSearch ? 'flex' : 'hidden md:flex'
            }`}
          >
            <Search className="ml-3 w-3.5 h-3.5 text-text-muted flex-shrink-0" />
            <input
              type="text"
              placeholder="Search fields or cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent py-2 pr-3 text-sm font-rajdhani text-text-primary placeholder:text-text-muted outline-none"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="mr-2 text-text-muted hover:text-text-primary">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            className="md:hidden p-2 border border-border bg-surface text-text-secondary hover:text-text-primary transition-colors"
            onClick={() => setShowSearch(!showSearch)}
          >
            {showSearch ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {FILTER_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`flex-shrink-0 px-2.5 py-1.5 text-xs font-rajdhani font-700 tracking-widest uppercase transition-colors clip-tactical-sm ${
                activeFilter === type
                  ? 'bg-olive text-text-primary'
                  : 'bg-surface border border-border text-text-secondary hover:border-olive-light hover:text-text-primary'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-1 pl-2 border-l border-border text-xs text-text-muted font-rajdhani whitespace-nowrap">
          <span className="font-bold text-text-secondary">{filteredFields.length}</span>
          <span>fields</span>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative overflow-hidden">
        <MapView
          fields={filteredFields}
          selectedFieldId={selectedField?.id ?? null}
          onFieldSelect={handleFieldSelect}
          userLocation={userLocation}
        />

        <FieldSidePanel
          field={selectedField}
          distance={selectedField ? getDistance(selectedField) : undefined}
          onClose={() => setSelectedField(null)}
        />

        {/* Nearby fields list */}
        {!selectedField && (
          <div className="hidden md:block absolute bottom-4 left-4 max-w-[280px] w-full">
            <div className="bg-background/90 backdrop-blur-md border border-border overflow-hidden">
              <div className="px-3 py-2 border-b border-border flex items-center justify-between">
                <span className="font-bebas tracking-widest text-sm text-text-secondary">
                  Nearby Fields
                </span>
                {userLocation ? (
                  <span className="text-xs text-olive-light font-rajdhani flex items-center gap-1">
                    <Navigation2 className="w-3 h-3" />
                    Location found
                  </span>
                ) : (
                  <span className="text-xs text-text-muted font-rajdhani">Enable location</span>
                )}
              </div>
              <div className="max-h-60 overflow-y-auto">
                {filteredFields
                  .slice()
                  .sort((a, b) => {
                    if (!userLocation) return b.rating - a.rating
                    return getDistance(a)! - getDistance(b)!
                  })
                  .slice(0, 6)
                  .map((field) => {
                    const dist = getDistance(field)
                    return (
                      <button
                        key={field.id}
                        onClick={() => handleFieldSelect(field)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 border-b border-border/50 hover:bg-surface transition-colors text-left group"
                      >
                        <div className="flex-shrink-0">
                          {field.indoor ? (
                            <Building2 className="w-4 h-4 text-text-muted" />
                          ) : (
                            <TreePine className="w-4 h-4 text-olive-light" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-rajdhani font-700 text-sm text-text-primary truncate">
                            {field.name}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <StarRating rating={field.rating} showCount={false} size="sm" />
                            {dist !== undefined && (
                              <span className="text-xs text-text-muted font-rajdhani">
                                {dist.toFixed(1)} mi
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-text-secondary transition-colors flex-shrink-0" />
                      </button>
                    )
                  })}
              </div>
            </div>
          </div>
        )}

        {/* Locate me */}
        {!userLocation && (
          <button
            onClick={() => {
              navigator.geolocation?.getCurrentPosition(
                (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                () => null,
              )
            }}
            className="hidden md:flex absolute bottom-4 right-4 items-center gap-2 px-3 py-2 bg-background/90 backdrop-blur-md border border-border hover:border-olive text-text-secondary hover:text-text-primary font-rajdhani text-xs font-600 tracking-widest uppercase transition-colors"
          >
            <Navigation2 className="w-3.5 h-3.5 text-orange" />
            Use My Location
          </button>
        )}
      </div>
    </div>
  )
}
