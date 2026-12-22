import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'

export interface DropdownItem {
  label: string
  onSelect: () => void
  danger?: boolean
  disabled?: boolean
  shortcut?: string
}

export interface DropdownProps {
  trigger: ReactNode
  items: (DropdownItem | 'separator')[]
  align?: 'left' | 'right'
  label?: string
  header?: string
  className?: string
}

/** Menu with click-outside, Escape, arrow-key navigation and focus restoration. */
export function Dropdown({
  trigger,
  items,
  align = 'left',
  label = 'Open menu',
  header,
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  const menuItems = () => {
    if (!menuRef.current) return [] as HTMLButtonElement[]
    return Array.from(
      menuRef.current.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)'),
    )
  }

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    const buttons = menuItems()
    if (buttons.length) {
      setActiveIndex(0)
      buttons[0].focus()
    }
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const closeAndRestore = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!open) return
    if (event.key === 'Escape') {
      event.preventDefault()
      closeAndRestore()
      return
    }
    const buttons = menuItems()
    if (!buttons.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      let next = activeIndex
      if (event.key === 'ArrowDown') next = (activeIndex + 1) % buttons.length
      if (event.key === 'ArrowUp') next = (activeIndex - 1 + buttons.length) % buttons.length
      if (event.key === 'Home') next = 0
      if (event.key === 'End') next = buttons.length - 1
      setActiveIndex(next)
      buttons[next]?.focus()
    }
  }

  const menuClasses = ['cb-dropdown__menu']
  if (align === 'right') menuClasses.push('cb-dropdown__menu--right')

  return (
    <div
      ref={rootRef}
      className={['cb-dropdown', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className="cb-icon-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={label}
        title={label}
        onClick={() => setOpen((value) => !value)}
      >
        {trigger}
      </button>
      {open ? (
        <div ref={menuRef} id={menuId} className={menuClasses.join(' ')} role="menu" aria-label={label}>
          {header ? <div className="cb-dropdown__header">{header}</div> : null}
          {items.map((item, index) =>
            item === 'separator' ? (
              <div key={'sep-' + index} className="cb-dropdown__separator" role="separator" />
            ) : (
              <button
                key={item.label + '-' + index}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={
                  'cb-dropdown__item' + (item.danger ? ' cb-dropdown__item--danger' : '')
                }
                onClick={() => {
                  setOpen(false)
                  triggerRef.current?.focus()
                  item.onSelect()
                }}
              >
                <span>{item.label}</span>
                {item.shortcut ? (
                  <span className="cb-dropdown__shortcut">{item.shortcut}</span>
                ) : null}
              </button>
            ),
          )}
        </div>
      ) : null}
    </div>
  )
}
