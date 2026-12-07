import { damageLocations } from './data'
import type { DamageDraft } from './types'

export const tireDamage = 'Poškodená pneumatika'
export const tireDamageHint = 'Poškodenú pneumatiku možno zvoliť iba pri nárazníkoch a zadných dverách.'

export function allowsTireDamage(location: string) {
  return damageLocations.some((part) => part.name === location && part.allowsTireDamage)
}

export function getReportErrors(draft: DamageDraft) {
  const errors: Record<string, string> = {}
  if (!draft.location) errors.location = 'Vyberte miesto poškodenia na obrázku.'
  if (!draft.type) errors.type = 'Vyberte druh poškodenia.'
  if (draft.type === tireDamage && !allowsTireDamage(draft.location)) errors.type = tireDamageHint
  if (!draft.photos.length) errors.photos = 'Priložte aspoň jednu fotografiu.'
  return errors
}
