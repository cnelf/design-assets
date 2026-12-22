import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface DropdownItem {
  label: string
  onSelect: () => void
  danger?: boolean
  disabled?: boolean
}

export interface DropdownProps {
  trigger: ReactNode
  items: (DropdownItem | 'separator')[]
  align?: 'left' | 'right'
  label?: string
}

/** Click-outside + Escape menu. Trigger content is rendered inside a button. */
export function Dropdown({ trigger, items, align = 'left', label = '打开菜单' }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="pr-dropdown">
      <button
        type="button"
        className="pr-icon-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((value) => !value)}
      >
        {trigger}
      </button>
      {open ? (
        <div
          className={['pr-dropdown__menu', align === 'right' ? 'pr-dropdown__menu--right' : '']
            .filter(Boolean)
            .join(' ')}
          role="menu"
        >
          {items.map((item, index) =>
            item === 'separator' ? (
              <div key={`sep-${index}`} className="pr-dropdown__separator" role="separator" />
            ) : (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={['pr-dropdown__item', item.danger ? 'pr-dropdown__item--danger' : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  setOpen(false)
                  item.onSelect()
                }}
              >
                {item.label}
              </button>
            ),
          )}
        </div>
      ) : null}
    </div>
  )
}
