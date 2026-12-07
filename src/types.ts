export type Role = 'customer' | 'worker'

export type Screen = 'vehicles' | 'car' | 'damages' | 'report' | 'review' | 'success' | 'worker-car' | 'history' | 'help' | 'profile'

export interface UserProfile {
  name: string
  birthDate: string
}

export interface HelpMessage {
  id: number
  text: string
  sentAt: string
}

export type SuccessKind = 'damage' | 'return'

export interface Car {
  name: string
  image: string
  brand: string
  model: string
  year: number
  vin: string
  mileage: number
  state: string
}

export interface FleetVehicle {
  car: Car
  index: number
  isRented: boolean
}

export interface DamageLocation {
  name: string
  left: string
  top: string
  width: string
  height: string
  dot: [number, number]
  allowsTireDamage?: boolean
}

export interface DamagePhoto {
  name: string
  url?: string
}

export interface DamageDraft {
  location: string
  type: string
  description: string
  severity: number
  photos: DamagePhoto[]
}

export interface ReportedDamage extends DamageDraft {
  id: number
  carIndex: number
  reportedAt: string
}
