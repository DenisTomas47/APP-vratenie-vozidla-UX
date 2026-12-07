import { PageHeader } from '../components/PageHeader'
import { VehicleRow } from '../components/VehicleRow'
import type { Car } from '../types'

interface HistoryPageProps {
  cars: Car[]
  onBack: () => void
  onOpenMenu: () => void
}

export function HistoryPage({ cars, onBack, onOpenMenu }: HistoryPageProps) {
  return (
    <main className="page history-page">
      <PageHeader onOpenMenu={onOpenMenu} onBack={onBack}>
        <h1>História</h1>
        <p className="subtitle">Vrátené vozidlá</p>
      </PageHeader>
      {cars.length === 0 ? (
        <div className="empty-vehicles">
          <h2>Zatiaľ ste nevrátili žiadne vozidlo</h2>
          <p>Po vrátení sa vozidlo zobrazí v histórii.</p>
        </div>
      ) : (
        <ul className="worker-list" aria-label="Vrátené vozidlá">
          {cars.map((car) => <VehicleRow key={car.vin} car={car} status="Vrátené" />)}
        </ul>
      )}
    </main>
  )
}
