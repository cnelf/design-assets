import { useRef, type KeyboardEvent as ReactKeyboardEvent } from 'react'

export interface TabItem {
  value: string
  label: string
  disabled?: boolean
}

export interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (value: string) => void
  ariaLabel: string
  className?: string
}

/** Accessible tab strip: arrow keys move selection and focus, Home/End jump. */
export function Tabs({ items, value, onChange, ariaLabel, className }: TabsProps) {
  const enabled = items.filter((item) => !item.disabled)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const move = (current: string, delta: number | 'first' | 'last') => {
    if (!enabled.length) return
    const index = enabled.findIndex((item) => item.value === current)
    if (index < 0) return
    let nextIndex = index
    if (delta === 'first') nextIndex = 0
    else if (delta === 'last') nextIndex = enabled.length - 1
    else nextIndex = (index + delta + enabled.length) % enabled.length
    const next = enabled[nextIndex]
    if (!next) return
    onChange(next.value)
    refs.current[next.value]?.focus()
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, current: string) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(current, 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(current, -1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      move(current, 'first')
    } else if (event.key === 'End') {
      event.preventDefault()
      move(current, 'last')
    }
  }

  return (
    <div
      className={['at-tabs', className].filter(Boolean).join(' ')}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item) => (
        <button
          key={item.value}
          ref={(node) => {
            refs.current[item.value] = node
          }}
          type="button"
          role="tab"
          className="at-tab"
          aria-selected={item.value === value}
          disabled={item.disabled}
          tabIndex={item.value === value ? 0 : -1}
          onClick={() => onChange(item.value)}
          onKeyDown={(event) => handleKeyDown(event, item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
