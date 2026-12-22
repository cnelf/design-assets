import type { ReactNode } from 'react'

export interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  actionDisabled?: boolean
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  actionDisabled = false,
}: EmptyStateProps) {
  return (
    <div className="sh-empty">
      {icon && (
        <span className="sh-empty__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2 className="sh-empty__title">{title}</h2>
      <p className="sh-empty__body">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          className="sh-empty__cta"
          onClick={onAction}
          disabled={actionDisabled}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
