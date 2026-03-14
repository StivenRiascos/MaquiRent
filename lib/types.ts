// User types
export type UserRole = 'propietario' | 'contratista'

export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: UserRole
  location?: string
  avatar?: string
  createdAt: Date
}

// Machinery types
export type MachineryCategory = 
  | 'excavadora'
  | 'retroexcavadora'
  | 'bulldozer'
  | 'rodillo'
  | 'motoniveladora'
  | 'cargador'
  | 'volqueta'
  | 'grua'
  | 'otros'

export type MachineryStatus = 'disponible' | 'alquilada' | 'mantenimiento'

export interface Machinery {
  id: string
  ownerId: string
  ownerName: string
  title: string
  category: MachineryCategory
  brand: string
  model: string
  year: number
  description: string
  specifications: {
    power?: string
    weight?: string
    capacity?: string
    fuelType?: string
  }
  pricePerDay: number
  pricePerWeek?: number
  pricePerMonth?: number
  images: string[]
  location: {
    address: string
    municipality: string
    lat: number
    lng: number
  }
  status: MachineryStatus
  rating: number
  reviewCount: number
  createdAt: Date
}

// Rental request types
export type RentalStatus = 
  | 'pendiente'
  | 'aprobada'
  | 'rechazada'
  | 'activa'
  | 'completada'
  | 'cancelada'

export interface RentalRequest {
  id: string
  machineryId: string
  machineryTitle: string
  ownerId: string
  contractorId: string
  contractorName: string
  startDate: Date
  endDate: Date
  totalPrice: number
  status: RentalStatus
  message?: string
  createdAt: Date
}

// Filter types
export interface MachineryFilters {
  category?: MachineryCategory
  municipality?: string
  minPrice?: number
  maxPrice?: number
  status?: MachineryStatus
}

// Municipalities in Putumayo
export const PUTUMAYO_MUNICIPALITIES = [
  'Mocoa',
  'Puerto Asis',
  'Orito',
  'Valle del Guamuez',
  'San Miguel',
  'Puerto Caicedo',
  'Puerto Guzman',
  'Villagarzon',
  'Santiago',
  'Colon',
  'Sibundoy',
  'San Francisco',
  'Puerto Leguizamo'
] as const

export const MACHINERY_CATEGORIES: { value: MachineryCategory; label: string }[] = [
  { value: 'excavadora', label: 'Excavadora' },
  { value: 'retroexcavadora', label: 'Retroexcavadora' },
  { value: 'bulldozer', label: 'Bulldozer' },
  { value: 'rodillo', label: 'Rodillo Compactador' },
  { value: 'motoniveladora', label: 'Motoniveladora' },
  { value: 'cargador', label: 'Cargador Frontal' },
  { value: 'volqueta', label: 'Volqueta' },
  { value: 'grua', label: 'Grua' },
  { value: 'otros', label: 'Otros' },
]
