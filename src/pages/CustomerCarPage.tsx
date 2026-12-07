import { Button } from '../components/Button'
import { CarDetails } from '../components/CarDetails'
import { PageHeader } from '../components/PageHeader'
import { SuccessNotice } from '../components/SuccessNotice'
import type { Car, SuccessKind } from '../types'

interface CustomerCarPageProps {
  car: Car
  isRented: boolean
  isSuccessView: boolean
  notice: SuccessKind | null
  onBack: () => void
  onReturn: () => void
  onViewDamages: () => void
  onNewReport: () => void
}

export function CustomerCarPage({
  car,
  isRented,
  isSuccessView,
  notice,
  onBack,
  onReturn,
  onViewDamages,
  onNewReport,
}: CustomerCarPageProps) {
  return (
    <main className={`page car-detail-page${isSuccessView ? ' success-page' : ''}`}>
      <PageHeader
        onBack={onBack}
        action={
          <Button icon="check" variant="primary" disabled={!isRented} onClick={onReturn}>
            {isRented ? 'Vrátiť' : 'Vrátené'}
          </Button>
        }
      />
      {isSuccessView && notice && (
        <SuccessNotice message={notice === 'return' ? 'Vozidlo bolo úspešne vrátené' : 'Bolo nahlásené nové poškodenie'} />
      )}
      <CarDetails car={car} compact={isSuccessView} stateOverride={isRented ? undefined : 'Voľné'} />
      <div className="stack-actions">
        <Button onClick={onViewDamages}>
          {isSuccessView ? 'Zoznam poškodení' : 'Zoznam už nahlásených poškodení'}
        </Button>
        <Button disabled={!isRented} onClick={onNewReport}>Nahlásiť nové poškodenie</Button>
      </div>
      {!isSuccessView && !isRented && (
        <p className="returned-note">Vozidlo už bolo vrátené. Nové poškodenie nie je možné nahlásiť.</p>
      )}
    </main>
  )
}
