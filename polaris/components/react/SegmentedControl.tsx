import {
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'

export interface SegmentItem {
  value: string
  label: string
  icon?: ReactNode
  disabled?: boolean
}

export interface SegmentedControlProps {
  items: SegmentItem[]
  value: string
  onChange: (value: string) => void
  ariaLabel: string
  className?: string
}

export function SegmentedControl({
  items,
  value,
  onChange,
  ariaLabel,
  className,
}: SegmentedControlProps) {
  const enabled = items.filter((item) => !item.disabled)
  const hasSelected = enabled.some((item) => item.value === value)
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
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      move(current, 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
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
      className={['po-segmented', className].filter(Boolean).join(' ')}
      role="group"
      aria-label={ariaLabel}
    >
      {items.map((item) => (
        <button
          key={item.value}
          ref={(node) => {
            refs.current[item.value] = node
          }}
          type="button"
          className="po-segment"
          aria-pressed={item.value === value}
          disabled={item.disabled}
          tabIndex={item.value === value || (!hasSelected && item.value === enabled[0]?.value) ? 0 : -1}
          onClick={() => onChange(item.value)}
          onKeyDown={(event) => handleKeyDown(event, item.value)}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </div>
  )
}
