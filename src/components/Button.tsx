import type { ReactNode } from 'react'
import { Icon } from './Icon'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'tonal' | 'primary' | 'text' | 'danger'
  icon?: 'back' | 'check'
  type?: 'button' | 'submit'
  disabled?: boolean
}

export function Button({
  children,
  onClick,
  variant = 'tonal',
  icon,
  type = 'button',
  disabled,
}: ButtonProps) {
  return (
    <button className={`md-button ${variant}`} onClick={onClick} type={type} disabled={disabled}>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  )
}
