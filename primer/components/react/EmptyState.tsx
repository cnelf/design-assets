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
    <div className="pr-empty">
      {icon && (
        <span className="pr-empty__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2 className="pr-empty__title">{title}</h2>
      <p className="pr-empty__body">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          className="pr-empty__cta"
          onClick={onAction}
          disabled={actionDisabled}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
