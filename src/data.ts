import type { Car, DamageDraft, DamageLocation, Role, UserProfile } from './types'

export const profiles: Record<Role, UserProfile> = {
  customer: { name: 'Denis Tomaš', birthDate: '1996-04-18' },
  worker: { name: 'Martin Novák', birthDate: '1990-09-12' },
}

export const cars: Car[] = [
  {
    name: 'Porsche 911 GT3 RS',
    image: '/assets/fb353.png',
    brand: 'Porsche',
    model: '911 GT3 RS',
    year: 2025,
    vin: 'WPOAB2A92HS123456',
    mileage: 6538,
    state: 'Požičané',
  },
  {
    name: 'Hyundai I30 N',
    image: '/assets/39c0d.png',
    brand: 'Hyundai',
    model: 'I30 N',
    year: 2023,
    vin: 'TMAHC81DPNJ042718',
    mileage: 18420,
    state: 'Požičané',
  },
  {
    name: 'Tesla model S',
    image: '/assets/aa7bd.png',
    brand: 'Tesla',
    model: 'Model S',
    year: 2024,
    vin: '5YJSA1E21MF438902',
    mileage: 11265,
    state: 'Požičané',
  },
  {
    name: 'Mclaren P1',
    image: '/assets/4c0e6.png',
    brand: 'McLaren',
    model: 'P1',
    year: 2022,
    vin: 'SBM12ABA7EW000321',
    mileage: 4870,
    state: 'Požičané',
  },
]

export const damageLocations: DamageLocation[] = [
  { name: 'Zadný nárazník', left: '0%', top: '15.9%', width: '10.3%', height: '69.8%', dot: [4, 51], allowsTireDamage: true },
  { name: 'Ľavé zadné dvere', left: '13%', top: '13%', width: '25%', height: '28%', dot: [24, 27], allowsTireDamage: true },
  { name: 'Ľavé predné dvere', left: '38%', top: '13%', width: '25%', height: '28%', dot: [49, 27] },
  { name: 'Ľavý predný nárazník', left: '64%', top: '13%', width: '28%', height: '28%', dot: [82, 25], allowsTireDamage: true },
  { name: 'Zadné sklo', left: '10.3%', top: '35.7%', width: '10.3%', height: '30.8%', dot: [15, 51] },
  { name: 'Strecha', left: '20.5%', top: '35.7%', width: '36.3%', height: '29.7%', dot: [38, 51] },
  { name: 'Predné sklo', left: '56.8%', top: '35.7%', width: '15%', height: '29.7%', dot: [64, 51] },
  { name: 'Kapota', left: '73.6%', top: '35.7%', width: '16.1%', height: '29.7%', dot: [82, 51] },
  { name: 'Predný nárazník', left: '90.1%', top: '35.7%', width: '9.9%', height: '29.7%', dot: [96, 51], allowsTireDamage: true },
  { name: 'Pravé zadné dvere', left: '13%', top: '69%', width: '25%', height: '23%', dot: [25, 77], allowsTireDamage: true },
  { name: 'Pravé predné dvere', left: '39%', top: '69%', width: '25%', height: '23%', dot: [50, 77] },
  { name: 'Pravý predný nárazník', left: '64%', top: '69%', width: '28%', height: '23%', dot: [82, 77], allowsTireDamage: true },
]

export const emptyDraft: DamageDraft = {
  location: '',
  type: '',
  description: '',
  severity: 5,
  photos: [],
}
