import type { ReactNode } from 'react'

export interface DataListItem {
  term: string
  description: ReactNode
}

export interface DataListProps {
  items: DataListItem[]
  className?: string
}

export function DataList({ items, className }: DataListProps) {
  return (
    <dl className={['ra-datalist', className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <div key={item.term} style={{ display: 'contents' }}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </div>
      ))}
    </dl>
  )
}
