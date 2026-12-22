export interface TimelineItem {
  title: string
  meta?: string
  description?: string
}

export interface TimelineProps {
  items: TimelineItem[]
  label: string
  className?: string
}

export function Timeline({ items, label, className }: TimelineProps) {
  return (
    <ol className={['pr-timeline', className].filter(Boolean).join(' ')} aria-label={label}>
      {items.map((item) => (
        <li key={`${item.meta ?? ''}-${item.title}`} className="pr-timeline__item">
          {item.meta ? <div className="pr-timeline__meta">{item.meta}</div> : null}
          <div className="pr-timeline__title">{item.title}</div>
          {item.description ? <div className="pr-timeline__meta">{item.description}</div> : null}
        </li>
      ))}
    </ol>
  )
}
