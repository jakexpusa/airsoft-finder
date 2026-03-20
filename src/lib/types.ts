export interface AirsoftField {
  id: string
  name: string
  shortDescription: string
  description: string
  rating: number
  reviewCount: number
  photos: string[]
  hours: Record<string, string>
  address: string
  city: string
  state: string
  phone: string
  website: string
  lat: number
  lng: number
  tags: string[]
  fieldTypes: string[]   // derived display types for UI badges
  amenities: string[]
  priceRange?: string
  indoor: boolean
  established?: number
  acres?: number
  sqft?: number
  status?: 'verify-before-visiting'
}

export type EventType = 'MilSim' | 'Night Op' | 'RPG' | 'Swap Meet' | 'Special Ops' | 'Open Play'

export interface AirsoftEvent {
  id: string
  fieldId: string
  fieldName: string
  title: string
  /** ISO date string (YYYY-MM-DD) or 'TBD' */
  date: string
  time?: string
  description: string
  maxPlayers?: number
  currentPlayers?: number
  price?: string
  image: string
  type: EventType
  signupUrl?: string
  recurring?: boolean
}
