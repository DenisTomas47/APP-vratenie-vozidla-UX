import { useEffect, useState } from 'react'
import { AlertDialog } from './components/AlertDialog'
import { ConfirmationDialog } from './components/ConfirmationDialog'
import { ProfileMenu } from './components/ProfileMenu'
import { SeverityDialog } from './components/SeverityDialog'
import { allowsTireDamage, getReportErrors, tireDamage } from './damageRules'
import { cars, emptyDraft, profiles as initialProfiles } from './data'
import { CustomerCarPage } from './pages/CustomerCarPage'
import { DamagesPage } from './pages/DamagesPage'
import { HelpPage } from './pages/HelpPage'
import { HistoryPage } from './pages/HistoryPage'
import { ProfilePage } from './pages/ProfilePage'
import { ReportPage } from './pages/ReportPage'
import { ReviewPage } from './pages/ReviewPage'
import { VehiclesPage } from './pages/VehiclesPage'
import { WorkerCarPage } from './pages/WorkerCarPage'
import { WorkerVehiclesPage } from './pages/WorkerVehiclesPage'
import type { DamageDraft, HelpMessage, ReportedDamage, Role, Screen, SuccessKind, UserProfile } from './types'

export function App() {
  const [role, setRole] = useState<Role>('customer')
  const [screen, setScreen] = useState<Screen>('vehicles')
  const [selectedCarIndex, setSelectedCarIndex] = useState(0)
  const [returnedCars, setReturnedCars] = useState<number[]>([])
  const [successKind, setSuccessKind] = useState<SuccessKind>('damage')
  const [customerNoticeVisible, setCustomerNoticeVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [profiles, setProfiles] = useState(initialProfiles)
  const [helpMessages, setHelpMessages] = useState<Record<Role, HelpMessage[]>>({ customer: [], worker: [] })
  const [draft, setDraft] = useState<DamageDraft>(emptyDraft)
  const [reportedDamages, setReportedDamages] = useState<ReportedDamage[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showScale, setShowScale] = useState(false)
  const [showWrongVehicleAlert, setShowWrongVehicleAlert] = useState(false)
  const [showHandoverConfirmation, setShowHandoverConfirmation] = useState(false)
  const [showDeleteDamages, setShowDeleteDamages] = useState(false)
  const [workerSuccess, setWorkerSuccess] = useState<string | null>(null)
  const [workerDamageSaved, setWorkerDamageSaved] = useState(false)
  const [submitFailed, setSubmitFailed] = useState(false)

  const fleet = cars.map((car, index) => ({ car, index, isRented: !returnedCars.includes(index) }))
  const customerRentals = fleet.filter(({ isRented }) => isRented)
  const { car: selectedCar, isRented: selectedCarIsRented } = fleet[selectedCarIndex]
  const selectedDamages = reportedDamages.filter((damage) => damage.carIndex === selectedCarIndex)
  const canReport = role === 'worker' || selectedCarIsRented
  const carScreen = role === 'worker' ? 'worker-car' : 'car'

  useEffect(() => {
    if (!customerNoticeVisible && !workerSuccess && !workerDamageSaved) return
    const timeout = window.setTimeout(() => {
      setCustomerNoticeVisible(false)
      setWorkerSuccess(null)
      setWorkerDamageSaved(false)
    }, 3500)
    return () => window.clearTimeout(timeout)
  }, [customerNoticeVisible, successKind, workerSuccess, workerDamageSaved])

  const go = (next: Screen) => {
    setMenuOpen(false)
    setScreen(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const switchRole = (next: Role) => {
    setRole(next)
    setScreen('vehicles')
    setMenuOpen(false)
    setWorkerSuccess(null)
  }

  const openMenu = () => setMenuOpen((open) => !open)
  const goToVehicles = () => go('vehicles')
  const goToCar = () => go(carScreen)
  const viewDamages = () => go('damages')

  const saveProfile = (profile: UserProfile) => {
    setProfiles((current) => ({ ...current, [role]: profile }))
  }

  const addHelpMessage = (text: string) => {
    const sentAt = new Date().toISOString()
    setHelpMessages((current) => ({
      ...current,
      [role]: [...current[role], { id: current[role].length + 1, text, sentAt }],
    }))
  }

  const selectCar = (index: number) => {
    setSelectedCarIndex(index)
    goToCar()
  }

  const startNewReport = () => {
    if (!canReport) return
    setDraft(emptyDraft)
    setErrors({})
    setSubmitFailed(false)
    setWorkerDamageSaved(false)
    go('report')
  }

  const editDraftField = <K extends keyof DamageDraft,>(field: K, value: DamageDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }))
    if (field !== 'severity') setErrors((current) => ({ ...current, [field]: '' }))
  }

  const selectDamageLocation = (location: string) => {
    setDraft((current) => ({
      ...current,
      location,
      type: current.type === tireDamage && !allowsTireDamage(location) ? '' : current.type,
    }))
    setErrors((current) => ({ ...current, location: '' }))
  }

  const addPhotos = (files: File[]) => {
    if (!files.length) return
    editDraftField('photos', files.slice(0, 3).map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    })))
  }

  const addDemoPhotos = () => {
    editDraftField('photos', [
      { name: 'Fotka č.1' },
      { name: 'Fotka č.2' },
      { name: 'Fotka č.3' },
    ])
  }

  const validateReport = () => {
    const nextErrors = getReportErrors(draft)
    setErrors(nextErrors)
    if (!Object.keys(nextErrors).length) go('review')
  }

  const showCustomerSuccess = (kind: SuccessKind) => {
    setSuccessKind(kind)
    setCustomerNoticeVisible(true)
    go('success')
  }

  const submitReport = () => {
    if (!navigator.onLine) {
      setSubmitFailed(true)
      return
    }
    setSubmitFailed(false)
    setReportedDamages((current) => [
      ...current,
      {
        ...draft,
        photos: [...draft.photos],
        id: Date.now(),
        carIndex: selectedCarIndex,
        reportedAt: new Intl.DateTimeFormat('sk-SK', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date()),
      },
    ])
    if (role === 'worker') {
      setWorkerDamageSaved(true)
      goToCar()
    } else {
      showCustomerSuccess('damage')
    }
  }

  const endRental = () => {
    setReturnedCars((current) => [...current, selectedCarIndex])
  }

  const returnCurrentCar = () => {
    if (!selectedCarIsRented) return
    endRental()
    showCustomerSuccess('return')
  }

  const requestTakeOver = () => {
    if (!selectedCarIsRented) {
      setShowWrongVehicleAlert(true)
      return
    }
    setShowHandoverConfirmation(true)
  }

  const takeOverCar = () => {
    endRental()
    setWorkerSuccess(selectedCar.name)
    goToVehicles()
  }

  const deleteDamages = () => {
    setReportedDamages((current) => current.filter((damage) => damage.carIndex !== selectedCarIndex))
    setShowDeleteDamages(false)
  }

  return (
    <div className="app-shell">
      {screen === 'vehicles' && (
        role === 'customer' ? (
          <VehiclesPage
            vehicles={customerRentals}
            profileName={profiles.customer.name}
            onOpenMenu={openMenu}
            onSelectCar={selectCar}
          />
        ) : (
          <WorkerVehiclesPage vehicles={fleet} takenCarName={workerSuccess} onOpenMenu={openMenu} onSelectCar={selectCar} />
        )
      )}
      {role === 'customer' && screen === 'history' && (
        <HistoryPage
          cars={returnedCars.slice().reverse().map((index) => cars[index])}
          onBack={goToVehicles}
          onOpenMenu={openMenu}
        />
      )}
      {screen === 'help' && (
        <HelpPage
          key={role}
          role={role}
          messages={helpMessages[role]}
          onBack={goToVehicles}
          onOpenMenu={openMenu}
          onSubmit={addHelpMessage}
        />
      )}
      {screen === 'profile' && (
        <ProfilePage
          key={role}
          role={role}
          profile={profiles[role]}
          rentedCount={customerRentals.length}
          onBack={goToVehicles}
          onOpenMenu={openMenu}
          onSave={saveProfile}
        />
      )}
      {role === 'customer' && (screen === 'car' || screen === 'success') && (
        <CustomerCarPage
          car={selectedCar}
          isRented={selectedCarIsRented}
          isSuccessView={screen === 'success'}
          notice={customerNoticeVisible ? successKind : null}
          onBack={goToVehicles}
          onReturn={() => setShowHandoverConfirmation(true)}
          onViewDamages={viewDamages}
          onNewReport={startNewReport}
        />
      )}
      {role === 'worker' && screen === 'worker-car' && (
        <WorkerCarPage
          car={selectedCar}
          isRented={selectedCarIsRented}
          damageCount={selectedDamages.length}
          showReportSuccess={workerDamageSaved}
          onBack={goToVehicles}
          onTakeOver={requestTakeOver}
          onViewDamages={viewDamages}
          onNewReport={startNewReport}
          onDeleteDamages={() => setShowDeleteDamages(true)}
        />
      )}
      {screen === 'damages' && (
        <DamagesPage
          carName={selectedCar.name}
          damages={selectedDamages}
          canReport={canReport}
          onBack={goToCar}
          onOpenMenu={openMenu}
          onNewReport={startNewReport}
        />
      )}
      {screen === 'report' && (
        <ReportPage
          draft={draft}
          errors={errors}
          onBack={goToCar}
          onOpenMenu={openMenu}
          onSelectLocation={selectDamageLocation}
          onEditField={editDraftField}
          onShowScale={() => setShowScale(true)}
          onAddPhotos={addPhotos}
          onAddDemoPhotos={addDemoPhotos}
          onReview={validateReport}
        />
      )}
      {screen === 'review' && (
        <ReviewPage draft={draft} onEdit={() => go('report')} onOpenMenu={openMenu} onSubmit={submitReport} />
      )}

      {menuOpen && (
        <ProfileMenu
          role={role}
          profileName={profiles[role].name}
          onClose={() => setMenuOpen(false)}
          onSwitchRole={switchRole}
          onHistory={() => go('history')}
          onHelp={() => go('help')}
          onProfile={() => go('profile')}
        />
      )}
      {showScale && <SeverityDialog onClose={() => setShowScale(false)} />}
      {showHandoverConfirmation && (
        <ConfirmationDialog
          title={role === 'customer' ? 'Vrátiť vozidlo?' : 'Prevziať vozidlo?'}
          message={`Naozaj chcete ${role === 'customer' ? 'vrátiť' : 'prevziať'} vozidlo ${selectedCar.name}?`}
          confirmLabel={role === 'customer' ? 'Áno, vrátiť' : 'Áno, prevziať'}
          onCancel={() => setShowHandoverConfirmation(false)}
          onConfirm={() => {
            setShowHandoverConfirmation(false)
            if (role === 'customer') returnCurrentCar()
            else takeOverCar()
          }}
        />
      )}
      {submitFailed && (
        <AlertDialog
          id="submit-error-title"
          title="Hlásenie sa nepodarilo odoslať"
          message="Skontrolujte pripojenie a skúste to znova. Všetky zadané údaje zostali zachované."
          onCancel={() => setSubmitFailed(false)}
          action={{ label: 'Zopakovať odoslanie', onClick: submitReport }}
        />
      )}
      {role === 'worker' && screen === 'worker-car' && showWrongVehicleAlert && (
        <AlertDialog
          id="wrong-car-title"
          title="Vozidlo nie je v prenájme"
          message="Toto vozidlo nemá aktívny prenájom, preto ho nie je možné prevziať. Jeho stav sa nezmenil."
          action={{
            label: 'Späť na zoznam vozidiel',
            onClick: () => {
              setShowWrongVehicleAlert(false)
              goToVehicles()
            },
          }}
        />
      )}
      {role === 'worker' && showDeleteDamages && (
        <AlertDialog
          id="delete-damages-title"
          title="Vymazať všetky poškodenia?"
          message={`Všetky nahlásené poškodenia pre vozidlo ${selectedCar.name} budú natrvalo odstránené.`}
          onCancel={() => setShowDeleteDamages(false)}
          action={{ label: 'Vymazať poškodenia', onClick: deleteDamages, variant: 'danger' }}
        />
      )}
    </div>
  )
}
