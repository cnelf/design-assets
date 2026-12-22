import { useId, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface AccordionItem {
  id: string
  title: ReactNode
  content: ReactNode
  defaultOpen?: boolean
  disabled?: boolean
}

export interface AccordionProps {
  items: AccordionItem[]
  multiple?: boolean
  className?: string
  onChange?: (openIds: string[]) => void
}

/** Controlled internally, supports single or multiple open panels. */
export function Accordion({ items, multiple = false, className, onChange }: AccordionProps) {
  const baseId = useId()
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items.filter((item) => item.defaultOpen).map((item) => item.id),
  )

  const toggle = (id: string) => {
    const isOpen = openIds.includes(id)
    const next = isOpen
      ? openIds.filter((item) => item !== id)
      : multiple
        ? [...openIds, id]
        : [id]
    setOpenIds(next)
    onChange?.(next)
  }

  return (
    <div className={['cb-accordion', className].filter(Boolean).join(' ')}>
      {items.map((item, index) => {
        const open = openIds.includes(item.id)
        const triggerId = baseId + '-trigger-' + index
        const panelId = baseId + '-panel-' + index
        return (
          <div key={item.id} className="cb-accordion__item">
            <button
              id={triggerId}
              type="button"
              className="cb-accordion__trigger"
              aria-expanded={open}
              aria-controls={panelId}
              disabled={item.disabled}
              onClick={() => toggle(item.id)}
            >
              <span>{item.title}</span>
              <Icon name="chevron-down" size="sm" className="cb-accordion__chevron" />
            </button>
            {open ? (
              <div
                id={panelId}
                className="cb-accordion__panel"
                role="region"
                aria-labelledby={triggerId}
              >
                {item.content}
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
