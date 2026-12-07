import type { Role } from '../types'

interface ProfileMenuProps {
  role: Role
  profileName: string
  onClose: () => void
  onSwitchRole: (role: Role) => void
  onHistory: () => void
  onHelp: () => void
  onProfile: () => void
}

export function ProfileMenu({ role, profileName, onClose, onSwitchRole, onHistory, onHelp, onProfile }: ProfileMenuProps) {
  return (
    <>
      <button className="scrim clear" aria-label="Zavrieť menu" onClick={onClose} />
      <aside className="profile-menu">
        <div className="menu-person">
          <img src="/assets/54eaa.png" alt="" />
          <div>
            <small>{role === 'customer' ? 'Zákazník' : 'Pracovník'}</small>
            <strong className="wrap-anywhere">{profileName}</strong>
          </div>
        </div>
        <hr />
        <button onClick={() => onSwitchRole(role === 'customer' ? 'worker' : 'customer')}>
          {role === 'customer' ? 'Prepnúť na pracovníka' : 'Prepnúť na zákazníka'}
        </button>
        {role === 'customer' && <button onClick={onHistory}>História</button>}
        <button onClick={onHelp}>Pomoc</button>
        <button onClick={onProfile}>Môj profil</button>
      </aside>
    </>
  )
}
