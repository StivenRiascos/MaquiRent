import type { Machinery, User, RentalRequest } from './types'

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'carlos@ejemplo.com',
    name: 'Carlos Rodriguez',
    phone: '+57 312 456 7890',
    role: 'propietario',
    location: 'Mocoa, Putumayo',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    email: 'maria@ejemplo.com',
    name: 'Maria Gonzalez',
    phone: '+57 315 789 0123',
    role: 'contratista',
    location: 'Puerto Asis, Putumayo',
    createdAt: new Date('2024-02-20'),
  },
]

export const mockMachinery: Machinery[] = [
  {
    id: '1',
    ownerId: '1',
    ownerName: 'Carlos Rodriguez',
    title: 'Excavadora CAT 320D',
    category: 'excavadora',
    brand: 'Caterpillar',
    model: '320D',
    year: 2019,
    description: 'Excavadora hidraulica en excelente estado, ideal para movimiento de tierras y excavaciones profundas. Mantenimiento al dia.',
    specifications: {
      power: '148 HP',
      weight: '20,000 kg',
      capacity: '1.2 m3',
      fuelType: 'Diesel',
    },
    pricePerDay: 1200000,
    pricePerWeek: 7000000,
    pricePerMonth: 25000000,
    images: ['/machinery/excavadora-1.jpg'],
    location: {
      address: 'Km 5 Via Mocoa - Villagarzon',
      municipality: 'Mocoa',
      lat: 1.1494,
      lng: -76.6519,
    },
    status: 'disponible',
    rating: 4.8,
    reviewCount: 12,
    createdAt: new Date('2024-03-01'),
  },
  {
    id: '2',
    ownerId: '1',
    ownerName: 'Carlos Rodriguez',
    title: 'Retroexcavadora John Deere 310L',
    category: 'retroexcavadora',
    brand: 'John Deere',
    model: '310L',
    year: 2020,
    description: 'Retroexcavadora versatil para trabajos de construccion y excavacion. Perfecta para obras medianas.',
    specifications: {
      power: '97 HP',
      weight: '8,500 kg',
      capacity: '0.8 m3',
      fuelType: 'Diesel',
    },
    pricePerDay: 800000,
    pricePerWeek: 4500000,
    pricePerMonth: 16000000,
    images: ['/machinery/retroexcavadora-1.jpg'],
    location: {
      address: 'Barrio Centro',
      municipality: 'Puerto Asis',
      lat: 0.5072,
      lng: -76.5019,
    },
    status: 'disponible',
    rating: 4.5,
    reviewCount: 8,
    createdAt: new Date('2024-03-10'),
  },
  {
    id: '3',
    ownerId: '1',
    ownerName: 'Carlos Rodriguez',
    title: 'Bulldozer Komatsu D65EX',
    category: 'bulldozer',
    brand: 'Komatsu',
    model: 'D65EX',
    year: 2018,
    description: 'Bulldozer potente para nivelacion de terrenos y movimiento de grandes volumenes de tierra.',
    specifications: {
      power: '205 HP',
      weight: '19,500 kg',
      capacity: '4.5 m3',
      fuelType: 'Diesel',
    },
    pricePerDay: 1500000,
    pricePerWeek: 8500000,
    pricePerMonth: 30000000,
    images: ['/machinery/bulldozer-1.jpg'],
    location: {
      address: 'Via Orito - San Miguel',
      municipality: 'Orito',
      lat: 0.6644,
      lng: -76.8708,
    },
    status: 'alquilada',
    rating: 4.9,
    reviewCount: 15,
    createdAt: new Date('2024-02-15'),
  },
  {
    id: '4',
    ownerId: '1',
    ownerName: 'Carlos Rodriguez',
    title: 'Rodillo Compactador BOMAG BW211',
    category: 'rodillo',
    brand: 'BOMAG',
    model: 'BW211',
    year: 2021,
    description: 'Rodillo vibratorio para compactacion de suelos y asfalto. Ideal para proyectos viales.',
    specifications: {
      power: '130 HP',
      weight: '11,000 kg',
      fuelType: 'Diesel',
    },
    pricePerDay: 600000,
    pricePerWeek: 3500000,
    pricePerMonth: 12000000,
    images: ['/machinery/rodillo-1.jpg'],
    location: {
      address: 'Zona Industrial',
      municipality: 'Villagarzon',
      lat: 1.0314,
      lng: -76.6169,
    },
    status: 'disponible',
    rating: 4.6,
    reviewCount: 6,
    createdAt: new Date('2024-03-20'),
  },
  {
    id: '5',
    ownerId: '1',
    ownerName: 'Carlos Rodriguez',
    title: 'Cargador Frontal CAT 950H',
    category: 'cargador',
    brand: 'Caterpillar',
    model: '950H',
    year: 2017,
    description: 'Cargador frontal de alta capacidad para carga y transporte de materiales.',
    specifications: {
      power: '213 HP',
      weight: '18,000 kg',
      capacity: '3.3 m3',
      fuelType: 'Diesel',
    },
    pricePerDay: 1100000,
    pricePerWeek: 6500000,
    pricePerMonth: 23000000,
    images: ['/machinery/cargador-1.jpg'],
    location: {
      address: 'Km 2 Via Sibundoy',
      municipality: 'Sibundoy',
      lat: 1.1911,
      lng: -76.9236,
    },
    status: 'disponible',
    rating: 4.7,
    reviewCount: 10,
    createdAt: new Date('2024-01-25'),
  },
  {
    id: '6',
    ownerId: '1',
    ownerName: 'Carlos Rodriguez',
    title: 'Volqueta Mack Granite',
    category: 'volqueta',
    brand: 'Mack',
    model: 'Granite',
    year: 2019,
    description: 'Volqueta de gran capacidad para transporte de materiales de construccion y agregados.',
    specifications: {
      power: '380 HP',
      weight: '15,000 kg',
      capacity: '16 m3',
      fuelType: 'Diesel',
    },
    pricePerDay: 700000,
    pricePerWeek: 4000000,
    pricePerMonth: 14000000,
    images: ['/machinery/volqueta-1.jpg'],
    location: {
      address: 'Barrio El Progreso',
      municipality: 'Valle del Guamuez',
      lat: 0.4333,
      lng: -76.9167,
    },
    status: 'disponible',
    rating: 4.4,
    reviewCount: 9,
    createdAt: new Date('2024-02-28'),
  },
]

export const mockRentalRequests: RentalRequest[] = [
  {
    id: '1',
    machineryId: '1',
    machineryTitle: 'Excavadora CAT 320D',
    ownerId: '1',
    contractorId: '2',
    contractorName: 'Maria Gonzalez',
    startDate: new Date('2024-04-01'),
    endDate: new Date('2024-04-15'),
    totalPrice: 18000000,
    status: 'pendiente',
    message: 'Necesito la excavadora para un proyecto de construccion de viviendas en Puerto Asis.',
    createdAt: new Date('2024-03-25'),
  },
]

// Helper function to format price in COP
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

// Helper function to get status badge color
export function getStatusColor(status: string): string {
  switch (status) {
    case 'disponible':
      return 'bg-green-100 text-green-800'
    case 'alquilada':
      return 'bg-primary/20 text-primary-foreground'
    case 'mantenimiento':
      return 'bg-destructive/20 text-destructive'
    case 'pendiente':
      return 'bg-yellow-100 text-yellow-800'
    case 'aprobada':
    case 'activa':
      return 'bg-green-100 text-green-800'
    case 'rechazada':
    case 'cancelada':
      return 'bg-destructive/20 text-destructive'
    case 'completada':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-muted text-muted-foreground'
  }
}
