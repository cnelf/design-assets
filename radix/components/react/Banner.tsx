import type { ReactNode } from 'react'

export type BannerTone = 'info' | 'success' | 'warn' | 'error'

export interface BannerProps {
  tone?: BannerTone
  title?: string
  children: ReactNode
  onDismiss?: () => void
  className?: string
}

/** Inline status banner. Use one tone per message; never encode state by color alone. */
export function Banner({ tone = 'info', title, children, onDismiss, className }: BannerProps) {
  const classes = ['ra-banner', `ra-banner--${tone}`]
  if (className) classes.push(className)
  return (
    <div className={classes.join(' ')} role={tone === 'error' ? 'alert' : 'status'}>
      <div className="ra-banner__body">
        {title ? <strong>{title}</strong> : null}
        {children}
      </div>
      {onDismiss ? (
        <button type="button" className="ra-banner__close ra-icon-btn" aria-label="关闭提示" onClick={onDismiss}>
          ×
        </button>
      ) : null}
    </div>
  )
}
