import type { HTMLAttributes, ReactNode } from 'react'

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  meta?: ReactNode
  footer?: ReactNode
  quiet?: boolean
  children: ReactNode
}

/** Bordered content surface with optional header, meta and footer slots. */
export function Panel({
  title,
  meta,
  footer,
  quiet = false,
  children,
  className,
  ...rest
}: PanelProps) {
  const classes = ['cb-panel']
  if (quiet) classes.push('cb-panel--quiet')
  if (className) classes.push(className)
  return (
    <section className={classes.join(' ')} {...rest}>
      {title || meta ? (
        <div className="cb-panel__title">
          {title ? <h2>{title}</h2> : <span />}
          {meta ? <span className="cb-panel__meta">{meta}</span> : null}
        </div>
      ) : null}
      <div className="cb-panel__body">{children}</div>
      {footer ? <div className="cb-panel__footer">{footer}</div> : null}
    </section>
  )
}
