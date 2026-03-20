'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Crosshair, Zap } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Find Fields' },
  { href: '/events', label: 'Events' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-olive rounded-sm opacity-80 group-hover:opacity-100 transition-opacity" />
            <Crosshair className="relative w-4 h-4 text-orange" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="text-[11px] font-bold tracking-[0.2em] uppercase text-text-secondary font-rajdhani"
              style={{ letterSpacing: '0.18em' }}
            >
              Play
            </span>
            <span className="font-bebas text-xl leading-none tracking-wide text-text-primary group-hover:text-orange transition-colors">
              Airsoft Now
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-1.5 font-rajdhani font-600 text-sm tracking-widest uppercase transition-colors ${
                  active
                    ? 'text-orange'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-orange" />
                )}
                {link.label}
              </Link>
            )
          })}

          <a
            href="#"
            className="ml-3 flex items-center gap-2 px-4 py-1.5 bg-orange text-background font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical-sm hover:bg-orange-light transition-colors"
          >
            <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
            Play Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-border tactical-grid">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 font-rajdhani font-600 text-sm tracking-widest uppercase border-l-2 transition-colors ${
                    active
                      ? 'border-orange text-orange bg-orange/5'
                      : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border-bright'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <a
              href="#"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 bg-orange text-background font-rajdhani font-700 text-sm tracking-widest uppercase clip-tactical-sm"
            >
              <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
              Play Now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
