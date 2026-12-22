import { useCallback, useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export interface SheetProps {
  open: boolean
  title?: ReactNode
  children: ReactNode
  actions?: ReactNode
  side?: 'bottom' | 'right'
  onClose: () => void
}

const FOCUSABLE = 'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

export function Sheet({ open, title, children, actions, side = 'bottom', onClose }: SheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const first = sheetRef.current?.querySelector<HTMLElement>(FOCUSABLE)
    first?.focus()
    return () => previous?.focus()
  }, [open])

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !sheetRef.current) return
      const items = Array.from(sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    },
    [onClose],
  )

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      className="m3-sheet-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={['m3-sheet', side === 'right' ? 'm3-sheet--right' : ''].filter(Boolean).join(' ')}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {side === 'bottom' ? <div className="m3-sheet__handle" aria-hidden="true" /> : null}
        {title ? (
          <div className="m3-sheet__header">
            <h2 id={titleId} className="m3-sheet__title">
              {title}
            </h2>
          </div>
        ) : null}
        <div className="m3-sheet__body">{children}</div>
        {actions ? <div className="m3-sheet__actions">{actions}</div> : null}
      </div>
    </div>,
    document.body,
  )
}
