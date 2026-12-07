import type { Car } from '../types'

interface VehicleRowProps {
  car: Car
  status: string
  isRented?: boolean
  onClick?: () => void
}

export function VehicleRow({ car, status, isRented, onClick }: VehicleRowProps) {
  const content = (
    <>
      <img src={car.image} alt="" />
      <div>
        <strong>{car.name}</strong>
        <span className={isRented ? 'status active' : 'status'}>{status}</span>
      </div>
    </>
  )

  if (onClick) {
    return (
      <button className="worker-card" onClick={onClick}>
        {content}
        <span aria-hidden="true">›</span>
      </button>
    )
  }

  return <li className="worker-card history-card">{content}</li>
}
