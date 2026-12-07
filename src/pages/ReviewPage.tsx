import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { VehicleDiagram } from '../components/VehicleDiagram'
import type { DamageDraft } from '../types'

interface ReviewPageProps {
  draft: DamageDraft
  onEdit: () => void
  onOpenMenu: () => void
  onSubmit: () => void
}

export function ReviewPage({ draft, onEdit, onOpenMenu, onSubmit }: ReviewPageProps) {
  return (
    <main className="page review-page">
      <PageHeader onOpenMenu={onOpenMenu} onBack={onEdit}>
        <h1>Kontrola údajov o poškodení</h1>
        <p className="subtitle">Prosím skontrolujte či sú všetky zadané údaje správne</p>
      </PageHeader>
      <dl className="review-list">
        <div><dt>Miesto poškodenia:</dt><dd>{draft.location}</dd></div>
      </dl>
      <VehicleDiagram selected={draft.location} />
      <dl className="review-list">
        <div><dt>Druh poškodenia:</dt><dd>{draft.type}</dd></div>
        <div><dt>Opis poškodenia:</dt><dd>{draft.description || 'Neuvedený'}</dd></div>
        <div><dt>Závažnosť poškodenia:</dt><dd>{draft.severity}/10</dd></div>
      </dl>
      <h3>Nahraté fotky poškodenia:</h3>
      <div className="review-photos">
        {draft.photos.map((photo, index) => (
          <div key={`${photo.name}-${index}`}>
            {photo.url ? <img src={photo.url} alt={`Fotka č.${index + 1}`} /> : <span>Fotka č.{index + 1}</span>}
          </div>
        ))}
      </div>
      <div className="bottom-actions">
        <Button icon="back" onClick={onEdit}>Chcem niečo upraviť</Button>
        <Button icon="check" variant="primary" onClick={onSubmit}>Nahlásiť</Button>
      </div>
    </main>
  )
}
