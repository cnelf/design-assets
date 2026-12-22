import type { ReactNode } from 'react'

export type BannerTone = 'info' | 'success' | 'warn' | 'error'

export interface BannerProps {
  tone?: BannerTone
  title?: string
  children: ReactNode
  onDismiss?: () => void
  dismissLabel?: string
  className?: string
}

/** Inline status banner. Pair tone with text or an icon; never rely on color alone. */
export function Banner({
  tone = 'info',
  title,
  children,
  onDismiss,
  dismissLabel = 'Dismiss notification',
  className,
}: BannerProps) {
  const classes = ['cb-banner', 'cb-banner--' + tone]
  if (className) classes.push(className)
  return (
    <div className={classes.join(' ')} role={tone === 'error' ? 'alert' : 'status'}>
      <div className="cb-banner__body">
        {title ? <span className="cb-banner__title">{title}</span> : null}
        <span>{children}</span>
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="cb-banner__close cb-icon-btn"
          aria-label={dismissLabel}
          title={dismissLabel}
          onClick={onDismiss}
        >
          ×
        </button>
      ) : null}
    </div>
  )
}
