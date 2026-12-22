import type { ReactNode } from 'react'

export interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  actionDisabled?: boolean
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  actionDisabled = false,
  className,
}: EmptyStateProps) {
  return (
    <div className={['cb-empty', className].filter(Boolean).join(' ')}>
      {icon ? (
        <span className="cb-empty__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <h2 className="cb-empty__title">{title}</h2>
      <p className="cb-empty__body">{description}</p>
      {actionLabel && onAction ? (
        <button
          type="button"
          className="cb-empty__cta"
          onClick={onAction}
          disabled={actionDisabled}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
