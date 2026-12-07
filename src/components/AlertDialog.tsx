import { Button } from './Button'

interface AlertDialogProps {
  id: string
  title: string
  message: string
  action: { label: string; onClick: () => void; variant?: 'primary' | 'danger' }
  onCancel?: () => void
}

export function AlertDialog({ id, title, message, action, onCancel }: AlertDialogProps) {
  const actionButton = <Button variant={action.variant ?? 'primary'} onClick={action.onClick}>{action.label}</Button>

  return (
    <div className="scrim" role="presentation">
      <section className="dialog error-dialog" role="alertdialog" aria-modal="true" aria-labelledby={id}>
        <div className="error-mark">!</div>
        <h2 id={id}>{title}</h2>
        <p>{message}</p>
        {onCancel ? (
          <div className="dialog-actions">
            <Button onClick={onCancel}>Zrušiť</Button>
            {actionButton}
          </div>
        ) : actionButton}
      </section>
    </div>
  )
}
