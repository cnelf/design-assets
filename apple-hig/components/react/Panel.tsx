import type { HTMLAttributes, ReactNode } from 'react'

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  meta?: ReactNode
  quiet?: boolean
  children: ReactNode
}

export function Panel({ title, meta, quiet = false, children, className, ...rest }: PanelProps) {
  return (
    <section
      className={['hig-panel', quiet ? 'hig-panel--quiet' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {(title || meta) && (
        <div className="hig-panel__title">
          {title ? <h2>{title}</h2> : null}
          {meta ? <span>{meta}</span> : null}
        </div>
      )}
      {children}
    </section>
  )
}
