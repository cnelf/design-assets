export type ToastTone = 'default' | 'success' | 'error' | 'info'

export interface ToastItem {
  id: string
  message: string
  tone?: ToastTone
}

export interface ToasterProps {
  toasts: readonly ToastItem[]
  label?: string
  className?: string
}

/** Fixed aria-live toast viewport. */
export function Toaster({ toasts, label = 'Notifications', className }: ToasterProps) {
  if (!toasts.length) return null
  return (
    <div
      className={['at-toaster', className].filter(Boolean).join(' ')}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      {toasts.map((item) => (
        <div
          key={item.id}
          className={[
            'at-toast',
            item.tone && item.tone !== 'default' ? 'at-toast--' + item.tone : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {item.message}
        </div>
      ))}
    </div>
  )
}
