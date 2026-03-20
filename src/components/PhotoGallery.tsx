'use client'

import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface PhotoGalleryProps {
  photos: string[]
  name: string
}

export default function PhotoGallery({ photos, name }: PhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const prev = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
  }

  const next = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % photos.length)
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightboxIndex(i)}
            className={`relative overflow-hidden bg-surface-2 border border-border hover:border-olive transition-all group ${
              i === 0 ? 'col-span-2 row-span-2' : ''
            }`}
            style={{ aspectRatio: i === 0 ? '16/10' : '4/3' }}
          >
            <img
              src={photo}
              alt={`${name} photo ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors z-10"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="w-5 h-5" />
          </button>

          <button
            className="absolute left-4 w-10 h-10 bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prev() }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={photos[lightboxIndex]}
            alt={`${name} photo ${lightboxIndex + 1}`}
            className="max-w-5xl max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="absolute right-4 w-10 h-10 bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); next() }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 text-xs font-rajdhani text-text-muted">
            {lightboxIndex + 1} / {photos.length}
          </div>
        </div>
      )}
    </>
  )
}
