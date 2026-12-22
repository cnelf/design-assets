export interface ToastItem {
  id: string
  message: string
  tone?: 'default' | 'success' | 'error' | 'info'
}

export interface ToasterProps {
  toasts: readonly ToastItem[]
}

export function Toaster({ toasts }: ToasterProps) {
  if (toasts.length === 0) return null
  return (
    <div className="m3-toaster" role="status" aria-live="polite">
      {toasts.map((item) => (
        <div
          key={item.id}
          className={['m3-toast', item.tone && item.tone !== 'default' ? 'm3-toast--' + item.tone : '']
            .filter(Boolean)
            .join(' ')}
        >
          {item.message}
        </div>
      ))}
    </div>
  )
}
