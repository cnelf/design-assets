export interface ToastItem {
  id: string
  message: string
}

export interface ToasterProps {
  toasts: readonly ToastItem[]
}

/** Renders the stacked, aria-live toast viewport used across the app. */
export function Toaster({ toasts }: ToasterProps) {
  if (toasts.length === 0) return null

  return (
    <div className="ds-toaster" role="status" aria-live="polite">
      {toasts.map((item) => (
        <div key={item.id} className="ds-toast">
          {item.message}
        </div>
      ))}
    </div>
  )
}
