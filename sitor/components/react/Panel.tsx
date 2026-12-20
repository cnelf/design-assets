import type { HTMLAttributes, ReactNode } from 'react'

export interface PanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode
  meta?: ReactNode
  children: ReactNode
}

/** Quiet bordered surface with optional header row. */
export function Panel({ title, meta, children, className, ...rest }: PanelProps) {
  return (
    <section className={['ds-panel', className].filter(Boolean).join(' ')} {...rest}>
      {(title || meta) && (
        <div className="ds-panel__title">
          {title && <h2>{title}</h2>}
          {meta && <span>{meta}</span>}
        </div>
      )}
      {children}
    </section>
  )
}
