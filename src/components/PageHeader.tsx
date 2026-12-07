import type { ReactNode } from 'react'
import { AvatarButton } from './AvatarButton'
import { Button } from './Button'

interface PageHeaderProps {
  onOpenMenu?: () => void
  onBack?: () => void
  action?: ReactNode
  children?: ReactNode
  inlineTitle?: boolean
}

export function PageHeader({ onOpenMenu, onBack, action, children, inlineTitle }: PageHeaderProps) {
  const backButton = onBack && <Button icon="back" onClick={onBack}>Späť</Button>

  return (
    <header className={inlineTitle ? 'page-header home-header' : 'page-header'}>
      <div className="page-header-bar">
        {onOpenMenu ? <AvatarButton onClick={onOpenMenu} /> : backButton}
        {(action || (onOpenMenu && backButton)) && (
          <div className="page-header-actions">
            {action}
            {onOpenMenu && backButton}
          </div>
        )}
      </div>
      {children && <div className="page-header-title">{children}</div>}
    </header>
  )
}
