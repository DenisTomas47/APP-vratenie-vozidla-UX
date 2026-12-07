import { useEffect, useRef } from 'react'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { VehicleDiagram } from '../components/VehicleDiagram'
import { allowsTireDamage, tireDamage, tireDamageHint } from '../damageRules'
import type { DamageDraft } from '../types'

interface ReportPageProps {
  draft: DamageDraft
  errors: Record<string, string>
  onBack: () => void
  onOpenMenu: () => void
  onSelectLocation: (location: string) => void
  onEditField: <K extends 'type' | 'description' | 'severity'>(field: K, value: DamageDraft[K]) => void
  onShowScale: () => void
  onAddPhotos: (files: File[]) => void
  onAddDemoPhotos: () => void
  onReview: () => void
}

export function ReportPage({
  draft,
  errors,
  onBack,
  onOpenMenu,
  onSelectLocation,
  onEditField,
  onShowScale,
  onAddPhotos,
  onAddDemoPhotos,
  onReview,
}: ReportPageProps) {
  const pageRef = useRef<HTMLElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const shouldScrollToError = useRef(false)
  const tireDamageAllowed = allowsTireDamage(draft.location)

  useEffect(() => {
    if (!shouldScrollToError.current) return
    shouldScrollToError.current = false
    pageRef.current?.querySelector('.field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [errors])

  return (
    <main className="page report-page" ref={pageRef}>
      <PageHeader onOpenMenu={onOpenMenu} onBack={onBack} />
      <section className="form-section">
        <h2>Miesto poškodenia</h2>
        <p className="subtitle">Kliknite na miesto na obrázku auta, kde je auto poškodené</p>
        <VehicleDiagram selected={draft.location} onSelect={onSelectLocation} />
        {draft.location && <p className="selection-chip">{draft.location}</p>}
        {errors.location && <p className="field-error">{errors.location}</p>}
      </section>

      <div className="form-row">
        <label className="field">
          <span>Druh poškodenia</span>
          <div className="select-wrap">
            <select
              value={draft.type}
              aria-describedby={!tireDamageAllowed ? 'tire-damage-hint' : undefined}
              onChange={(event) => onEditField('type', event.target.value)}
            >
              <option value="">Vyberte možnosť</option>
              <option>Škrabanec</option>
              <option>Preliačina</option>
              <option>Prasklina</option>
              <option>Chýbajúci diel</option>
              <option disabled={!tireDamageAllowed}>{tireDamage}</option>
            </select>
            <Icon name="down" />
          </div>
          {!tireDamageAllowed && <small className="field-hint" id="tire-damage-hint">{tireDamageHint}</small>}
          {errors.type && <small className="field-error">{errors.type}</small>}
        </label>
        <label className="field">
          <span>Opis poškodenia <small>(voliteľné)</small></span>
          <textarea
            placeholder="Opíšte poškodenie"
            value={draft.description}
            onChange={(event) => onEditField('description', event.target.value)}
          />
          {errors.description && <small className="field-error">{errors.description}</small>}
        </label>
      </div>

      <section className="severity">
        <div className="section-title-row">
          <h2>Závažnosť poškodenia</h2>
          <button className="icon-button" onClick={onShowScale} aria-label="Vysvetlenie stupnice">
            <Icon name="info" />
          </button>
          <span>{draft.severity} / 10</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={draft.severity}
          onChange={(event) => onEditField('severity', Number(event.target.value))}
          aria-label="Závažnosť poškodenia"
        />
        <div className="range-labels">{Array.from({ length: 10 }, (_, index) => <span key={index}>{index + 1}</span>)}</div>
      </section>

      <section className="photos-section">
        <h2>Fotky poškodenia</h2>
        <div className={`dropzone ${errors.photos ? 'invalid' : ''}`}>
          {draft.photos.length ? (
            <div className="photo-grid">
              {draft.photos.map((photo, index) => (
                <div className="photo-preview" key={`${photo.name}-${index}`}>
                  {photo.url ? <img src={photo.url} alt={`Nahratá fotografia ${index + 1}`} /> : <span>Fotka č.{index + 1}</span>}
                </div>
              ))}
            </div>
          ) : (
            <>
              <p>Presuňte fotky sem</p>
              <span>alebo</span>
              <Button onClick={() => fileRef.current?.click()}>Vybrať fotky</Button>
              <button className="demo-link" type="button" onClick={onAddDemoPhotos}>Použiť ukážkové fotky</button>
            </>
          )}
          <input
            ref={fileRef}
            hidden
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => onAddPhotos(Array.from(event.currentTarget.files ?? []))}
          />
        </div>
        {errors.photos && <p className="field-error">{errors.photos}</p>}
        <div className="form-submit">
          <Button icon="check" variant="primary" onClick={() => {
            shouldScrollToError.current = true
            onReview()
          }}>Skontrolovať údaje</Button>
        </div>
      </section>
    </main>
  )
}
