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
    <div className="ge-empty">
      {icon && (
        <span className="ge-empty__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2 className="ge-empty__title">{title}</h2>
      <p className="ge-empty__body">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          className="ge-empty__cta"
          onClick={onAction}
          disabled={actionDisabled}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
