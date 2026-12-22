import type { ReactNode } from 'react'

export type BannerTone = 'info' | 'success' | 'warn' | 'error'

export interface BannerProps {
  tone?: BannerTone
  title?: string
  children: ReactNode
  onDismiss?: () => void
  className?: string
}

export function Banner({ tone = 'info', title, children, onDismiss, className }: BannerProps) {
  const classes = ['hig-banner', 'hig-banner--' + tone]
  if (className) classes.push(className)
  return (
    <div className={classes.join(' ')} role={tone === 'error' ? 'alert' : 'status'}>
      <div className="hig-banner__body">
        {title ? <strong>{title}</strong> : null}
        {children}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="hig-banner__close hig-icon-btn"
          aria-label="关闭提示"
          title="关闭提示"
          onClick={onDismiss}
        >
          ×
        </button>
      ) : null}
    </div>
  )
}
