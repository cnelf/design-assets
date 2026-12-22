import { useRef, type KeyboardEvent, type ReactNode } from 'react'

export interface CommandBarItem {
  id: string
  label: string
  icon?: ReactNode
  onSelect: () => void
  disabled?: boolean
  pressed?: boolean
}

export interface CommandBarGroup {
  items: CommandBarItem[]
}

export type CommandBarEntry = CommandBarItem | CommandBarGroup | 'separator'

export interface CommandBarProps {
  items: CommandBarEntry[]
  ariaLabel: string
  className?: string
}

export function CommandBar({ items, ariaLabel, className }: CommandBarProps) {
  const toolbarRef = useRef<HTMLDivElement>(null)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    const buttons = Array.from(
      toolbarRef.current?.querySelectorAll<HTMLButtonElement>('.fl-commandbar__item:not(:disabled)') ?? [],
    )
    if (buttons.length === 0) return
    event.preventDefault()
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
    let next = 0
    if (event.key === 'End') next = buttons.length - 1
    else if (event.key === 'ArrowRight') next = current < 0 ? 0 : (current + 1) % buttons.length
    else if (event.key === 'ArrowLeft') next = current <= 0 ? buttons.length - 1 : current - 1
    buttons[next]?.focus()
  }

  const renderItem = (item: CommandBarItem) => (
    <button
      key={item.id}
      type="button"
      className="fl-commandbar__item"
      disabled={item.disabled}
      aria-pressed={item.pressed}
      onClick={item.onSelect}
    >
      {item.icon ? <span className="fl-commandbar__icon">{item.icon}</span> : null}
      <span>{item.label}</span>
    </button>
  )

  return (
    <div
      ref={toolbarRef}
      className={['fl-commandbar', className].filter(Boolean).join(' ')}
      role="toolbar"
      aria-label={ariaLabel}
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
    >
      {items.map((entry, index) => {
        if (entry === 'separator') {
          return <span key={'sep-' + index} className="fl-commandbar__divider" role="separator" />
        }
        if ('items' in entry) {
          return (
            <div key={'group-' + index} className="fl-commandbar__group">
              {entry.items.map(renderItem)}
            </div>
          )
        }
        return renderItem(entry)
      })}
    </div>
  )
}
