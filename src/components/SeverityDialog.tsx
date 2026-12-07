import { Icon } from './Icon'

export function SeverityDialog({ onClose }: { onClose: () => void }) {
  return (
    <div className="scrim" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="scale-title">
        <button className="dialog-close" onClick={onClose} aria-label="Zavrieť"><Icon name="close" /></button>
        <h2 id="scale-title">Stupnica poškodenia</h2>
        <p>1/10 — ľahké poškodenie<br />Takmer neviditeľný škrabanec alebo iné drobné poškodenie.</p>
        <p>10/10 — závažné poškodenie<br />Vozidlo nie je pojazdné alebo je ťažko poškodené.</p>
      </section>
    </div>
  )
}
