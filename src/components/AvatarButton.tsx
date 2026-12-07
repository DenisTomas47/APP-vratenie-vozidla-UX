export function AvatarButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="avatar-button" onClick={onClick} aria-label="Otvoriť používateľské menu">
      <img src="/assets/54eaa.png" alt="" />
    </button>
  )
}
