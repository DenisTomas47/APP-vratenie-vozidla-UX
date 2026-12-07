import type { ReportedDamage } from '../types'
import { VehicleDiagram } from './VehicleDiagram'

export function DamageCard({ damage, number }: { damage: ReportedDamage; number: number }) {
  return (
    <article className="damage-card">
      <div className="damage-card-heading">
        <div>
          <span className="eyebrow">Hlásenie č. {number}</span>
          <h2>{damage.type}</h2>
        </div>
        <span className="severity-badge">{damage.severity}/10</span>
      </div>
      <VehicleDiagram selected={damage.location} />
      <dl>
        <div><dt>Miesto:</dt><dd>{damage.location}</dd></div>
        <div><dt>Opis:</dt><dd>{damage.description || 'Neuvedený'}</dd></div>
        <div><dt>Nahlásené:</dt><dd>{damage.reportedAt}</dd></div>
        <div><dt>Fotografie:</dt><dd>{damage.photos.length}</dd></div>
      </dl>
      {damage.photos.length > 0 && (
        <div className="damage-card-photos">
          {damage.photos.map((photo, index) => (
            <div key={`${damage.id}-${index}`}>
              {photo.url ? (
                <img src={photo.url} alt={`Fotografia poškodenia ${index + 1}`} />
              ) : (
                <span>Fotka č.{index + 1}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </article>
  )
}
