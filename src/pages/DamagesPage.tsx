import { Button } from '../components/Button'
import { DamageCard } from '../components/DamageCard'
import { PageHeader } from '../components/PageHeader'
import type { ReportedDamage } from '../types'

interface DamagesPageProps {
  carName: string
  damages: ReportedDamage[]
  canReport: boolean
  onBack: () => void
  onOpenMenu: () => void
  onNewReport: () => void
}

export function DamagesPage({ carName, damages, canReport, onBack, onOpenMenu, onNewReport }: DamagesPageProps) {
  return (
    <main className="page damages-page">
      <PageHeader onOpenMenu={onOpenMenu} onBack={onBack}>
        <span className="eyebrow">{carName}</span>
        <h1>Nahlásené poškodenia</h1>
      </PageHeader>
      {damages.length === 0 ? (
        <div className="empty-damages">
          <div className="empty-damages-icon" aria-hidden="true">0</div>
          <h2>Nie su nahlasene ziadne poskodenia</h2>
          <p>Nové poškodenie môžete pridať priamo z tejto obrazovky.</p>
          <Button variant="primary" disabled={!canReport} onClick={onNewReport}>
            Nahlásiť nové poškodenie
          </Button>
        </div>
      ) : (
        <>
          <section className="damage-list">
            {damages.map((damage, index) => <DamageCard key={damage.id} damage={damage} number={index + 1} />)}
          </section>
          <div className="damage-list-action">
            <Button variant="primary" disabled={!canReport} onClick={onNewReport}>
              Nahlásiť ďalšie poškodenie
            </Button>
          </div>
        </>
      )}
    </main>
  )
}
