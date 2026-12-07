import { Icon } from './Icon'

interface SuccessNoticeProps {
  message: string
  title?: string
  compact?: boolean
}

export function SuccessNotice({ message, title = 'Úspech', compact = false }: SuccessNoticeProps) {
  return (
    <div className={`success-banner ${compact ? 'compact-banner ' : ''}temporary-notice`} role="status" aria-live="polite">
      <Icon name="check-dark" />
      <div><strong>{title}</strong><p>{message}</p></div>
    </div>
  )
}
