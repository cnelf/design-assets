import {
  useEffect,
  useId,
  useMemo,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { Icon } from './Icon'

export interface CommandItem {
  id: string
  label: string
  group?: string
  hint?: string
  shortcut?: string
  disabled?: boolean
}

export interface CommandMenuProps {
  items: CommandItem[]
  label?: string
  placeholder?: string
  emptyLabel?: string
  className?: string
  onSelect?: (item: CommandItem) => void
  onClose?: () => void
}

/** Searchable command menu with grouping and keyboard selection. */
export function CommandMenu({
  items,
  label = 'Command menu',
  placeholder = 'Type a command…',
  emptyLabel = 'No matching commands',
  className,
  onSelect,
  onClose,
}: CommandMenuProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const listId = useId()

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) =>
      [item.label, item.group ?? '', item.hint ?? '', item.id]
        .join(' ')
        .toLowerCase()
        .includes(needle),
    )
  }, [items, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const selectable = filtered.filter((item) => !item.disabled)

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>()
    for (const item of filtered) {
      const key = item.group ?? 'Commands'
      const list = map.get(key) ?? []
      list.push(item)
      map.set(key, list)
    }
    return Array.from(map.entries())
  }, [filtered])

  const choose = (item: CommandItem) => {
    if (item.disabled) return
    onSelect?.(item)
  }

  const activeId = filtered.length ? listId + '-option-' + activeIndex : undefined

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      if (onClose) onClose()
      else if (query) setQuery('')
      return
    }
    if (!selectable.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const currentItem = filtered[activeIndex]
      const currentSelectableIndex = currentItem
        ? selectable.findIndex((item) => item.id === currentItem.id)
        : -1
      let next = currentSelectableIndex
      if (event.key === 'ArrowDown') next = (currentSelectableIndex + 1 + selectable.length) % selectable.length
      if (event.key === 'ArrowUp') next = (currentSelectableIndex - 1 + selectable.length) % selectable.length
      const nextItem = selectable[next]
      if (nextItem) {
        const idx = filtered.findIndex((item) => item.id === nextItem.id)
        setActiveIndex(Math.max(idx, 0))
      }
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const item = filtered[activeIndex]
      if (item) choose(item)
    }
  }

  return (
    <div className={['po-command', className].filter(Boolean).join(' ')}>
      <div className="po-command__search">
        <Icon name="search" size="sm" />
        <input
          className="po-command__input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={label}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
        />
        <span className="po-kbd">Esc</span>
      </div>
      <div id={listId} className="po-command__list" role="listbox" aria-label={label}>
        {filtered.length ? (
          grouped.map(([group, groupItems]) => (
            <div key={group} className="po-command__group">
              <div className="po-command__label">{group}</div>
              {groupItems.map((item) => {
                const index = filtered.findIndex((entry) => entry.id === item.id)
                const selected = index === activeIndex
                return (
                  <button
                    key={item.id}
                    id={listId + '-option-' + index}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    disabled={item.disabled}
                    tabIndex={-1}
                    className="po-command__item"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => choose(item)}
                  >
                    <span className="po-command__main">{item.label}</span>
                    {item.hint ? <span className="po-command__hint">{item.hint}</span> : null}
                    {item.shortcut ? (
                      <span className="po-command__shortcut">{item.shortcut}</span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          ))
        ) : (
          <div className="po-command__empty">{emptyLabel}</div>
        )}
      </div>
    </div>
  )
}
