import { Button } from '../components/Button'
import { CarDetails } from '../components/CarDetails'
import { PageHeader } from '../components/PageHeader'
import { SuccessNotice } from '../components/SuccessNotice'
import type { Car } from '../types'

interface WorkerCarPageProps {
  car: Car
  isRented: boolean
  damageCount: number
  showReportSuccess: boolean
  onBack: () => void
  onTakeOver: () => void
  onViewDamages: () => void
  onNewReport: () => void
  onDeleteDamages: () => void
}

export function WorkerCarPage({
  car,
  isRented,
  damageCount,
  showReportSuccess,
  onBack,
  onTakeOver,
  onViewDamages,
  onNewReport,
  onDeleteDamages,
}: WorkerCarPageProps) {
  return (
    <main className="page car-detail-page worker-detail">
      <PageHeader
        onBack={onBack}
        action={<Button icon="check" variant="primary" onClick={onTakeOver}>Prevziať</Button>}
      />
      <CarDetails car={car} stateOverride={isRented ? 'Požičané' : 'Voľné'} />
      {showReportSuccess && <SuccessNotice compact message="Bolo nahlásené nové poškodenie" />}
      <div className="worker-rental-status">
        <span>Aktívny prenájom</span>
        <strong className={isRented ? 'has-rental' : 'no-rental'}>{isRented ? 'Áno' : 'Nie'}</strong>
      </div>
      <section className="worker-damage-management">
        <div>
          <h2>Nahlásené poškodenia</h2>
          <p>
            {damageCount === 0
              ? 'Pre toto vozidlo nie sú evidované žiadne poškodenia.'
              : `Počet evidovaných hlásení: ${damageCount}`}
          </p>
        </div>
        <div className="worker-damage-actions">
          <Button onClick={onViewDamages}>Zobraziť zoznam poškodení</Button>
          <Button variant="primary" onClick={onNewReport}>Pridať nové poškodenie</Button>
          <Button variant="danger" disabled={damageCount === 0} onClick={onDeleteDamages}>
            Vymazať všetky poškodenia
          </Button>
        </div>
      </section>
    </main>
  )
}
