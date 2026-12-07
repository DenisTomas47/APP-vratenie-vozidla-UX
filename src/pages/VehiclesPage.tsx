import { PageHeader } from '../components/PageHeader'
import type { FleetVehicle } from '../types'

interface VehiclesPageProps {
  vehicles: FleetVehicle[]
  profileName: string
  onOpenMenu: () => void
  onSelectCar: (index: number) => void
}

export function VehiclesPage({ vehicles, profileName, onOpenMenu, onSelectCar }: VehiclesPageProps) {
  return (
    <main className="page vehicles-page">
      <PageHeader onOpenMenu={onOpenMenu} inlineTitle>
        <span className="eyebrow wrap-anywhere">{profileName}</span>
        <h1>Vozidlá</h1>
      </PageHeader>
      <section className="vehicle-grid" aria-label="Zoznam vozidiel">
        {vehicles.map(({ car, index }) => (
          <button className="vehicle-card" key={car.name} onClick={() => onSelectCar(index)}>
            <span>{car.name}</span>
            <div><img src={car.image} alt={car.name} /></div>
          </button>
        ))}
      </section>
      {vehicles.length === 0 && (
        <div className="empty-vehicles">
          <h2>Nemáte žiadne požičané vozidlá</h2>
          <p>Všetky vozidlá boli úspešne vrátené.</p>
        </div>
      )}
    </main>
  )
}
