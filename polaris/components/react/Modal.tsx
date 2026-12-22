import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

export interface ModalProps {
  open: boolean
  title?: ReactNode
  children: ReactNode
  actions?: ReactNode
  wide?: boolean
  closeLabel?: string
  onClose: () => void
}

/** Accessible modal: portal, Escape, overlay click, focus trap and focus restore. */
export function Modal({
  open,
  title,
  children,
  actions,
  wide = false,
  closeLabel = 'Close dialog',
  onClose,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    )
    focusable?.[0]?.focus()
    return () => previous?.focus()
  }, [open])

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (!items.length) return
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

  if (!open) return null

  return createPortal(
    <div className="po-modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className={['po-modal', wide ? 'po-modal--wide' : ''].filter(Boolean).join(' ')}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : closeLabel}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          className="po-modal__close po-icon-btn"
          aria-label={closeLabel}
          title={closeLabel}
          onClick={onClose}
        >
          ×
        </button>
        {title ? (
          <h3 id={titleId} className="po-modal__title">
            {title}
          </h3>
        ) : null}
        <div className="po-modal__body">{children}</div>
        {actions ? <div className="po-modal__actions">{actions}</div> : null}
      </div>
    </div>,
    document.body,
  )
}
