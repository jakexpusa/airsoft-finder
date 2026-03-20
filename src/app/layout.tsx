import type { Metadata } from 'next'
import { Bebas_Neue, Rajdhani } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
})

const rajdhani = Rajdhani({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Play Airsoft Now — Find Fields Near You',
  description:
    'Discover the best airsoft fields, events, and operations near you. Play Airsoft Now is the tactical operator\'s guide to Southern California\'s top combat zones.',
  keywords: 'airsoft, airsoft fields, airsoft near me, milsim, CQB, tactical',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${rajdhani.variable} h-full`}
    >
      <body className="h-full bg-background text-text-primary font-rajdhani antialiased">
        <Header />
        {children}
      </body>
    </html>
  )
}
