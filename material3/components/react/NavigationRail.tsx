import type { ReactNode } from 'react'

export interface NavigationRailItem {
  id: string
  label: string
  icon?: ReactNode
  badge?: string
  disabled?: boolean
}

export interface NavigationRailProps {
  items: NavigationRailItem[]
  value: string
  onChange: (id: string) => void
  ariaLabel: string
  header?: ReactNode
  footer?: ReactNode
  className?: string
}

export function NavigationRail({
  items,
  value,
  onChange,
  ariaLabel,
  header,
  footer,
  className,
}: NavigationRailProps) {
  return (
    <nav className={['m3-rail', className].filter(Boolean).join(' ')} aria-label={ariaLabel}>
      {header ? <div className="m3-rail__header">{header}</div> : null}
      <div className="m3-rail__items">
        {items.map((item) => {
          const active = item.id === value
          return (
            <button
              key={item.id}
              type="button"
              className="m3-rail__item"
              aria-current={active ? 'page' : undefined}
              disabled={item.disabled}
              onClick={() => onChange(item.id)}
            >
              <span className="m3-rail__indicator">
                {item.icon}
                {item.badge ? <span className="m3-rail__badge">{item.badge}</span> : null}
              </span>
              <span className="m3-rail__label">{item.label}</span>
            </button>
          )
        })}
      </div>
      {footer ? <div className="m3-rail__footer">{footer}</div> : null}
    </nav>
  )
}
