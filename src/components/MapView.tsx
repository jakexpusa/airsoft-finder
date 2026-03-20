'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { LoadScript, GoogleMap, OverlayViewF, OverlayView } from '@react-google-maps/api'
import type { AirsoftField } from '@/lib/types'
import { darkMilitaryMapStyles } from '@/lib/mapStyles'
import { MapPin, Crosshair } from 'lucide-react'

const MAP_CENTER = { lat: 40.72, lng: -74.2 }
const MAP_ZOOM = 8
const LIBRARIES: ('places' | 'geometry')[] = ['places', 'geometry']

interface MapViewProps {
  fields: AirsoftField[]
  selectedFieldId: string | null
  onFieldSelect: (field: AirsoftField) => void
  userLocation: { lat: number; lng: number } | null
}

function TacticalPin({
  field,
  isSelected,
  onClick,
}: {
  field: AirsoftField
  isSelected: boolean
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const active = isSelected || hovered

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: 'translate(-50%, -100%)',
        cursor: 'pointer',
        transition: 'transform 0.15s ease',
        transformOrigin: 'bottom center',
      }}
      className={active ? 'scale-110' : 'scale-100 hover:scale-105'}
    >
      <div className="flex flex-col items-center">
        {/* Label */}
        <div
          className={`mb-1 px-2 py-0.5 text-[10px] font-rajdhani font-700 tracking-widest uppercase whitespace-nowrap transition-all duration-200 ${
            active
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-1 pointer-events-none'
          }`}
          style={{
            background: '#0a0a0a',
            border: `1px solid ${isSelected ? '#f97316' : '#4a5c2a'}`,
            color: isSelected ? '#f97316' : '#e8e8e0',
          }}
        >
          {field.name}
        </div>

        {/* Pin SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="46"
          viewBox="0 0 36 46"
        >
          {/* Drop shadow */}
          <ellipse cx="18" cy="44" rx="6" ry="2" fill="rgba(0,0,0,0.5)" />
          {/* Pin body */}
          <path
            d="M18 0C8.06 0 0 8.06 0 18c0 13 18 28 18 28S36 31 36 18C36 8.06 27.94 0 18 0z"
            fill={isSelected ? '#f97316' : '#4a5c2a'}
          />
          {/* Pin inner */}
          <circle
            cx="18"
            cy="18"
            r="11"
            fill="#0a0a0a"
            stroke={isSelected ? '#f97316' : '#5d7335'}
            strokeWidth="1"
          />
          {/* Crosshair arms */}
          <line x1="18" y1="9" x2="18" y2="13" stroke={isSelected ? '#0a0a0a' : '#f97316'} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="23" x2="18" y2="27" stroke={isSelected ? '#0a0a0a' : '#f97316'} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9" y1="18" x2="13" y2="18" stroke={isSelected ? '#0a0a0a' : '#f97316'} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="23" y1="18" x2="27" y2="18" stroke={isSelected ? '#0a0a0a' : '#f97316'} strokeWidth="1.5" strokeLinecap="round" />
          {/* Center dot */}
          <circle cx="18" cy="18" r="3" fill={isSelected ? '#0a0a0a' : '#f97316'} />
          <circle cx="18" cy="18" r="1.5" fill={isSelected ? '#f97316' : '#0a0a0a'} />
        </svg>
      </div>
    </div>
  )
}

function UserLocationPin() {
  return (
    <div
      style={{ transform: 'translate(-50%, -50%)' }}
      className="relative"
    >
      <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" style={{ width: 32, height: 32 }} />
      <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-lg relative z-10" />
    </div>
  )
}

function MapUnavailable() {
  return (
    <div className="absolute inset-0 bg-surface flex flex-col items-center justify-center tactical-grid">
      <div className="text-center max-w-sm px-6">
        <div className="w-16 h-16 mx-auto mb-4 border border-olive flex items-center justify-center">
          <Crosshair className="w-8 h-8 text-olive animate-radar" />
        </div>
        <h3 className="font-bebas text-2xl tracking-widest text-text-primary mb-2">
          Map Offline
        </h3>
        <p className="text-sm text-text-secondary font-rajdhani leading-relaxed">
          Add your Google Maps API key to{' '}
          <code className="text-orange font-mono text-xs bg-surface-2 px-1.5 py-0.5">
            .env.local
          </code>{' '}
          to enable live mapping.
        </p>
        <div className="mt-4 p-3 bg-surface-2 border border-border text-left font-mono text-xs text-olive-light">
          NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_key
        </div>
      </div>
    </div>
  )
}

export default function MapView({
  fields,
  selectedFieldId,
  onFieldSelect,
  userLocation,
}: MapViewProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || ''
  const [mapLoaded, setMapLoaded] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const mapRef = useRef<google.maps.Map | null>(null)

  const hasKey = apiKey && apiKey !== 'YOUR_API_KEY_HERE'

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map
    setMapLoaded(true)
  }, [])

  // Pan to selected field
  useEffect(() => {
    if (!mapRef.current || !selectedFieldId) return
    const field = fields.find((f) => f.id === selectedFieldId)
    if (field) {
      mapRef.current.panTo({ lat: field.lat, lng: field.lng })
      mapRef.current.panBy(-200, 0) // offset for side panel
    }
  }, [selectedFieldId, fields])

  if (!hasKey) {
    return (
      <div className="relative w-full h-full">
        <MapUnavailable />
        {/* Still show field markers in a demo grid */}
        <div className="absolute bottom-4 left-4 right-4 md:right-auto flex gap-2 overflow-x-auto pb-1">
          {fields.map((field) => (
            <button
              key={field.id}
              onClick={() => onFieldSelect(field)}
              className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 border font-rajdhani text-xs font-600 uppercase tracking-wider transition-colors clip-tactical-sm ${
                selectedFieldId === field.id
                  ? 'bg-orange border-orange text-background'
                  : 'bg-surface/90 border-border hover:border-olive text-text-secondary hover:text-text-primary'
              }`}
            >
              <MapPin className="w-3 h-3" />
              {field.name.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <LoadScript
      googleMapsApiKey={apiKey}
      libraries={LIBRARIES}
      onError={() => setLoadError(true)}
    >
      {loadError ? (
        <MapUnavailable />
      ) : (
        <GoogleMap
          mapContainerClassName="map-container"
          center={userLocation || MAP_CENTER}
          zoom={MAP_ZOOM}
          onLoad={onLoad}
          options={{
            styles: darkMilitaryMapStyles,
            disableDefaultUI: true,
            zoomControl: true,
            zoomControlOptions: {
              position: 3, // RIGHT_TOP
            },
            gestureHandling: 'greedy',
            clickableIcons: false,
          }}
        >
          {mapLoaded && (
            <>
              {/* Field pins */}
              {fields.map((field) => (
                <OverlayViewF
                  key={field.id}
                  position={{ lat: field.lat, lng: field.lng }}
                  mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                >
                  <TacticalPin
                    field={field}
                    isSelected={selectedFieldId === field.id}
                    onClick={() => onFieldSelect(field)}
                  />
                </OverlayViewF>
              ))}

              {/* User location */}
              {userLocation && (
                <OverlayViewF
                  position={userLocation}
                  mapPaneName={OverlayView.OVERLAY_LAYER}
                >
                  <UserLocationPin />
                </OverlayViewF>
              )}
            </>
          )}
        </GoogleMap>
      )}
    </LoadScript>
  )
}
