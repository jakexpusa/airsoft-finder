import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  MapPin,
  Clock,
  Phone,
  Globe,
  Shield,
  Navigation2,
  TreePine,
  Building2,
  CalendarDays,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react'
import { mockFields, mockEvents } from '@/lib/mockData'
import StarRating from '@/components/StarRating'
import PhotoGallery from '@/components/PhotoGallery'

interface Params {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return mockFields.map((f) => ({ id: f.id }))
}

export async function generateMetadata({ params }: Params) {
  const { id } = await params
  const field = mockFields.find((f) => f.id === id)
  if (!field) return {}
  return {
    title: `${field.name} — Play Airsoft Now`,
    description: field.shortDescription,
  }
}

export default async function FieldDetailPage({ params }: Params) {
  const { id } = await params
  const field = mockFields.find((f) => f.id === id)
  if (!field) notFound()

  const fieldEvents = mockEvents.filter((e) => e.fieldId === field.id)

  const typeColors: Record<string, string> = {
    Indoor: 'border-blue-500/40 text-blue-400',
    Outdoor: 'border-olive-light/40 text-olive-light',
    MilSim: 'border-orange/40 text-orange',
    CQB: 'border-red-500/40 text-red-400',
    Woodland: 'border-green-700/40 text-green-500',
    MOUT: 'border-orange/40 text-orange',
    default: 'border-border-bright text-text-secondary',
  }

  return (
    <div className="min-h-screen bg-background pt-14">
      {/* Verify warning */}
      {field.status === 'verify-before-visiting' && (
        <div className="bg-yellow-500/10 border-b border-yellow-500/30">
          <div className="max-w-screen-lg mx-auto px-4 md:px-8 py-3 flex items-center gap-3 text-yellow-400 text-sm font-rajdhani">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>
              <strong>Verify before visiting:</strong> Reports indicate this venue may have closed in mid-2024. Call ahead or check social media before making the trip.
            </span>
          </div>
        </div>
      )}

      {/* Hero */}
      <div className="relative h-72 md:h-96 bg-surface overflow-hidden">
        <img
          src={field.photos[0]}
          alt={field.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />

        {/* Tactical corner accents */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-orange/60" />
        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-orange/60" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-orange/60" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-orange/60" />

        {/* Back button */}
        <div className="absolute top-4 left-4">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 bg-background/80 backdrop-blur-sm border border-border text-text-secondary hover:text-text-primary font-rajdhani text-xs font-600 tracking-widest uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Map
          </Link>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 px-4 md:px-8 pb-6">
          <div className="flex flex-wrap gap-1.5 mb-2">
            {field.fieldTypes.map((type) => (
              <span
                key={type}
                className={`text-[10px] font-rajdhani font-700 tracking-widest uppercase px-2 py-0.5 border ${
                  typeColors[type] || typeColors.default
                }`}
              >
                {type}
              </span>
            ))}
          </div>
          <h1 className="font-bebas text-4xl md:text-5xl tracking-wide text-text-primary mb-2">
            {field.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <StarRating rating={field.rating} reviewCount={field.reviewCount} size="md" />
            <div className="flex items-center gap-1.5 text-sm text-text-secondary font-rajdhani">
              <MapPin className="w-3.5 h-3.5 text-olive-light" />
              {field.city}, {field.state}
            </div>
            {field.acres && (
              <div className="text-sm text-text-secondary font-rajdhani">
                <span className="text-text-primary font-bold">{field.acres}</span> acres
              </div>
            )}
            <div className="text-sm font-rajdhani">
              <span className="text-text-muted">Entry: </span>
              <span className="text-olive-light font-bold">{field.priceRange}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-lg mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-orange" />
                <h2 className="font-bebas text-xl tracking-widest text-text-primary">
                  About This Field
                </h2>
              </div>
              <p className="text-text-secondary font-rajdhani leading-relaxed text-base">
                {field.description}
              </p>
              {field.established && (
                <div className="mt-4 text-sm text-text-muted font-rajdhani">
                  Established <span className="text-text-secondary">{field.established}</span>
                </div>
              )}
            </section>

            {/* Photo gallery */}
            {field.photos.length > 1 && (
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-orange" />
                  <h2 className="font-bebas text-xl tracking-widest text-text-primary">
                    Photos
                  </h2>
                </div>
                <PhotoGallery photos={field.photos} name={field.name} />
              </section>
            )}

            {/* Amenities */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-orange" />
                <h2 className="font-bebas text-xl tracking-widest text-text-primary">
                  Amenities
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {field.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 px-3 py-2.5 bg-surface border border-border"
                  >
                    <Shield className="w-3.5 h-3.5 text-olive-light flex-shrink-0" />
                    <span className="text-sm text-text-secondary font-rajdhani">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming events */}
            {fieldEvents.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-5 bg-orange" />
                    <h2 className="font-bebas text-xl tracking-widest text-text-primary">
                      Upcoming Events
                    </h2>
                  </div>
                  <Link
                    href="/events"
                    className="text-xs font-rajdhani font-600 tracking-widest uppercase text-olive-light hover:text-text-primary flex items-center gap-1 transition-colors"
                  >
                    All Events <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {fieldEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex gap-4 p-4 bg-surface border border-border hover:border-olive transition-colors clip-tactical-sm"
                    >
                      <div className="flex-shrink-0 w-14 text-center">
                        <div className="font-bebas text-2xl leading-none text-orange">
                          {new Date(event.date).getDate()}
                        </div>
                        <div className="text-xs font-rajdhani font-700 uppercase tracking-widest text-text-muted">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-rajdhani font-700 tracking-widest uppercase px-1.5 py-0.5 border ${
                              event.type === 'MilSim'
                                ? 'border-orange/50 text-orange'
                                : event.type === 'Night Op'
                                ? 'border-purple-500/50 text-purple-400'
                                : event.type === 'RPG'
                                ? 'border-cyan-500/50 text-cyan-400'
                                : event.type === 'Swap Meet'
                                ? 'border-yellow-500/50 text-yellow-400'
                                : event.type === 'Special Ops'
                                ? 'border-red-500/50 text-red-400'
                                : 'border-olive/50 text-olive-light'
                            }`}
                          >
                            {event.type}
                          </span>
                        </div>
                        <h3 className="font-bebas text-lg tracking-wide text-text-primary">
                          {event.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 text-xs text-text-muted font-rajdhani">
                          <span>{event.time}</span>
                          {event.maxPlayers != null && (
                            <span>{event.currentPlayers != null ? `${event.currentPlayers}/` : ''}{event.maxPlayers} players</span>
                          )}
                          {event.price && <span className="text-olive-light font-bold">{event.price}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick info */}
            <div className="bg-surface border border-border overflow-hidden">
              <div className="px-4 py-3 bg-surface-2 border-b border-border">
                <span className="font-bebas tracking-widest text-sm text-text-secondary">
                  Field Info
                </span>
              </div>
              <div className="divide-y divide-border">
                <div className="px-4 py-3 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-olive-light mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs text-text-muted font-rajdhani uppercase tracking-wider mb-0.5">Address</div>
                    <div className="text-sm text-text-primary font-rajdhani">
                      {field.address}<br />{field.city}, {field.state}
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center gap-3">
                  <Phone className="w-4 h-4 text-olive-light flex-shrink-0" />
                  <div>
                    <div className="text-xs text-text-muted font-rajdhani uppercase tracking-wider mb-0.5">Phone</div>
                    <a href={`tel:${field.phone}`} className="text-sm text-text-primary hover:text-orange font-rajdhani transition-colors">
                      {field.phone}
                    </a>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center gap-3">
                  <Globe className="w-4 h-4 text-olive-light flex-shrink-0" />
                  <div>
                    <div className="text-xs text-text-muted font-rajdhani uppercase tracking-wider mb-0.5">Website</div>
                    <span className="text-sm text-text-secondary font-rajdhani">{field.website}</span>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-start gap-3">
                  {field.indoor ? (
                    <Building2 className="w-4 h-4 text-olive-light mt-0.5 flex-shrink-0" />
                  ) : (
                    <TreePine className="w-4 h-4 text-olive-light mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <div className="text-xs text-text-muted font-rajdhani uppercase tracking-wider mb-0.5">Type</div>
                    <div className="text-sm text-text-primary font-rajdhani">
                      {field.indoor ? 'Indoor' : 'Outdoor'}
                      {field.acres && ` · ${field.acres} acres`}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-surface border border-border overflow-hidden">
              <div className="px-4 py-3 bg-surface-2 border-b border-border flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-olive-light" />
                <span className="font-bebas tracking-widest text-sm text-text-secondary">Hours</span>
              </div>
              <div className="px-4 py-3 space-y-2">
                {Object.entries(field.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-text-secondary font-rajdhani">{day}</span>
                    <span className={`font-rajdhani ${hours === 'Closed' ? 'text-text-muted' : 'text-text-primary'}`}>
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${field.lat},${field.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-olive hover:bg-olive-light text-text-primary font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical transition-colors"
              >
                <Navigation2 className="w-4 h-4" />
                Get Directions
              </a>
              <Link
                href="/events"
                className="w-full flex items-center justify-center gap-2 py-3 bg-surface border border-border hover:border-orange text-text-secondary hover:text-text-primary font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical transition-colors"
              >
                <CalendarDays className="w-4 h-4 text-orange" />
                View All Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
