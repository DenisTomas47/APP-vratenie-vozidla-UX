import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import type { Role, UserProfile } from '../types'

interface ProfilePageProps {
  role: Role
  profile: UserProfile
  rentedCount: number
  onBack: () => void
  onOpenMenu: () => void
  onSave: (profile: UserProfile) => void
}

const birthDateFormat = new Intl.DateTimeFormat('sk-SK', { dateStyle: 'long' })
const ageFormat = new Intl.NumberFormat('sk-SK', { style: 'unit', unit: 'year', unitDisplay: 'long' })
const inputClass = 'min-h-12 w-full min-w-0 rounded-lg border border-[#d9d9d9] bg-white px-4 py-3'

export function ProfilePage({ role, profile, rentedCount, onBack, onOpenMenu, onSave }: ProfilePageProps) {
  const [draft, setDraft] = useState<UserProfile | null>(null)
  const birthday = new Date(`${profile.birthDate}T00:00:00`)
  const today = new Date()
  const maxBirthDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')
  const beforeBirthday = today.getMonth() < birthday.getMonth()
    || (today.getMonth() === birthday.getMonth() && today.getDate() < birthday.getDate())
  const age = today.getFullYear() - birthday.getFullYear() - Number(beforeBirthday)
  const details = [
    { label: 'Meno', value: profile.name },
    { label: 'Dátum narodenia', value: <time dateTime={profile.birthDate}>{birthDateFormat.format(birthday)}</time> },
    { label: 'Vek', value: ageFormat.format(age) },
  ]
  if (role === 'customer') details.push({ label: 'Počet požičaných vozidiel', value: String(rentedCount) })

  const saveDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft?.name.trim() || !draft.birthDate || draft.birthDate > maxBirthDate) return
    onSave({ name: draft.name.trim(), birthDate: draft.birthDate })
    setDraft(null)
  }

  return (
    <main className="page">
      <PageHeader onOpenMenu={onOpenMenu} onBack={onBack}>
        <h1>Môj profil</h1>
      </PageHeader>
      <section className="overflow-hidden rounded-2xl border border-[#e4e7eb] shadow-[0_3px_10px_rgba(0,0,0,0.05)]" aria-labelledby="profile-details-title">
        <div className="bg-[#f6f7f8] px-4 py-4 sm:px-5">
          <h2 id="profile-details-title">Profilové údaje</h2>
        </div>
        {draft ? (
          <form className="grid gap-4 border-t border-[#e4e7eb] p-4 sm:p-5" onSubmit={saveDetails}>
            <label className="grid min-w-0 gap-2">
              <span>Meno</span>
              <input
                className={inputClass}
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.currentTarget.value })}
              />
            </label>
            <label className="grid min-w-0 gap-2">
              <span>Dátum narodenia</span>
              <input
                className={inputClass}
                type="date"
                autoComplete="bday"
                required
                min="0001-01-01"
                max={maxBirthDate}
                value={draft.birthDate}
                onChange={(event) => setDraft({ ...draft, birthDate: event.currentTarget.value })}
              />
            </label>
            <div className="flex flex-wrap justify-end gap-3">
              <Button onClick={() => setDraft(null)}>Zrušiť</Button>
              <Button variant="primary" type="submit" disabled={!draft.name.trim()}>Uložiť zmeny</Button>
            </div>
          </form>
        ) : (
          <>
            <dl className="divide-y divide-[#e4e7eb] border-t border-[#e4e7eb] px-4 sm:px-5">
              {details.map(({ label, value }) => (
                <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
                  <dt className="text-[#666]">{label}</dt>
                  <dd className="wrap-anywhere font-['Inter:Semi_Bold',Inter,sans-serif] font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex justify-end border-t border-[#e4e7eb] p-4 sm:px-5">
              <Button onClick={() => setDraft(profile)}>Upraviť údaje</Button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}
