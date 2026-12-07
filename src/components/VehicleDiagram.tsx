import { damageLocations } from '../data'

interface VehicleDiagramProps {
  selected: string
  onSelect?: (location: string) => void
}

export function VehicleDiagram({ selected, onSelect }: VehicleDiagramProps) {
  const active = damageLocations.find((part) => part.name === selected)
  return (
    <div className="vehicle-diagram">
      <img src="/assets/142e0.png" alt="Pohľad zhora na vozidlo" />
      {onSelect &&
        damageLocations.map((part) => (
          <button
            key={part.name}
            aria-label={part.name}
            title={part.name}
            style={{ left: part.left, top: part.top, width: part.width, height: part.height }}
            onClick={() => onSelect(part.name)}
            type="button"
          />
        ))}
      {active && <span className="damage-dot" style={{ left: `${active.dot[0]}%`, top: `${active.dot[1]}%` }} />}
    </div>
  )
}
