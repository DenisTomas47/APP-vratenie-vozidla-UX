import type { Car } from '../types'

interface CarDetailsProps {
  car: Car
  compact?: boolean
  stateOverride?: string
}

export function CarDetails({ car, compact = false, stateOverride }: CarDetailsProps) {
  return (
    <div className={`car-details ${compact ? 'compact' : ''}`}>
      <img className="detail-car-image" src={car.image} alt={car.name} />
      <div>
        <h2>{car.name}</h2>
        <p>Značka: {car.brand}</p>
        <p>Model: {car.model}</p>
        <p>Ročník: {car.year}</p>
        <p>VIN: {car.vin}</p>
        <p>Najazdené km: {car.mileage.toLocaleString('sk-SK')}</p>
        <p>Stav: {stateOverride ?? car.state}</p>
      </div>
    </div>
  )
}
