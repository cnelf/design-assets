import type { ReactNode } from 'react'

export interface CommandItem {
  label: string
  shortcut?: string
  selected?: boolean
}

export interface CommandMenuProps {
  label?: string
  group?: string
  placeholder?: string
  items: CommandItem[]
  icon?: ReactNode
  className?: string
}

export function CommandMenu({
  label = '命令菜单',
  group = '建议',
  placeholder = '搜索命令…',
  items,
  icon,
  className,
}: CommandMenuProps) {
  return (
    <div className={['sh-command', className].filter(Boolean).join(' ')} role="region" aria-label={label}>
      <div className="sh-command__input">
        {icon}
        <input type="search" placeholder={placeholder} aria-label={placeholder} />
      </div>
      <div className="sh-command__list" role="listbox" aria-label={label}>
        <span className="sh-command__group">{group}</span>
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            role="option"
            aria-selected={item.selected ?? false}
            className="sh-command__item"
          >
            <span>{item.label}</span>
            {item.shortcut ? <span className="sh-command__shortcut">{item.shortcut}</span> : null}
          </button>
        ))}
      </div>
    </div>
  )
}
