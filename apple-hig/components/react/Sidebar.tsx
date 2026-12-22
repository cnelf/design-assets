import type { ReactNode } from 'react'

export interface SidebarItem {
  id: string
  label: string
  icon?: ReactNode
  badge?: string
  section?: string
  disabled?: boolean
}

export interface SidebarProps {
  items: SidebarItem[]
  value: string
  onChange: (id: string) => void
  ariaLabel: string
  title?: ReactNode
  footer?: ReactNode
  className?: string
}

export function Sidebar({ items, value, onChange, ariaLabel, title, footer, className }: SidebarProps) {
  const groups: { section?: string; items: SidebarItem[] }[] = []
  for (const item of items) {
    const current = groups[groups.length - 1]
    if (!current || current.section !== item.section) {
      groups.push({ section: item.section, items: [item] })
    } else {
      current.items.push(item)
    }
  }

  return (
    <aside className={['hig-sidebar', className].filter(Boolean).join(' ')}>
      {title ? <div className="hig-sidebar__header">{title}</div> : null}
      <nav className="hig-sidebar__nav" aria-label={ariaLabel}>
        {groups.map((group, index) => (
          <div key={(group.section || 'group') + '-' + index} className="hig-sidebar__group">
            {group.section ? <div className="hig-sidebar__section">{group.section}</div> : null}
            {group.items.map((item) => {
              const active = item.id === value
              return (
                <button
                  key={item.id}
                  type="button"
                  className="hig-sidebar__item"
                  aria-current={active ? 'page' : undefined}
                  disabled={item.disabled}
                  onClick={() => onChange(item.id)}
                >
                  {item.icon ? <span className="hig-sidebar__icon">{item.icon}</span> : null}
                  <span className="hig-sidebar__label">{item.label}</span>
                  {item.badge ? <span className="hig-sidebar__badge">{item.badge}</span> : null}
                </button>
              )
            })}
          </div>
        ))}
      </nav>
      {footer ? <div className="hig-sidebar__footer">{footer}</div> : null}
    </aside>
  )
}
