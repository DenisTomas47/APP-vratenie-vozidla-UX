import { PageHeader } from '../components/PageHeader'
import { SuccessNotice } from '../components/SuccessNotice'
import { VehicleRow } from '../components/VehicleRow'
import type { FleetVehicle } from '../types'

interface WorkerVehiclesPageProps {
  vehicles: FleetVehicle[]
  takenCarName: string | null
  onOpenMenu: () => void
  onSelectCar: (index: number) => void
}

export function WorkerVehiclesPage({ vehicles, takenCarName, onOpenMenu, onSelectCar }: WorkerVehiclesPageProps) {
  return (
    <main className="page worker-page">
      <PageHeader onOpenMenu={onOpenMenu} inlineTitle>
        <span className="eyebrow">Pracovník</span>
        <h1>Vozidlá na prevzatie</h1>
        <p className="subtitle">Vyberte vozidlo na prevzatie</p>
      </PageHeader>
      {takenCarName && (
        <SuccessNotice compact title="Vozidlo bolo prevzaté" message={`Vozidlo ${takenCarName} je pripravené na kontrolu.`} />
      )}
      <section className="worker-list">
        {vehicles.map(({ car, index, isRented }) => (
          <VehicleRow
            key={car.name}
            car={car}
            isRented={isRented}
            status={isRented ? 'Aktívny prenájom' : 'Bez aktívneho prenájmu'}
            onClick={() => onSelectCar(index)}
          />
        ))}
      </section>
    </main>
  )
}
