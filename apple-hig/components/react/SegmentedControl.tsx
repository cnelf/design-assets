import { useRef, type KeyboardEvent, type ReactNode } from 'react'

export interface SegmentedItem {
  value: string
  label: string
  icon?: ReactNode
  disabled?: boolean
}

export interface SegmentedControlProps {
  items: SegmentedItem[]
  value: string
  onChange: (value: string) => void
  ariaLabel: string
  fullWidth?: boolean
  className?: string
}

export function SegmentedControl({
  items,
  value,
  onChange,
  ariaLabel,
  fullWidth = false,
  className,
}: SegmentedControlProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const enabled = items
    .map((item, index) => ({ item, index }))
    .filter((entry) => !entry.item.disabled)

  const move = (event: KeyboardEvent<HTMLButtonElement>, current: string) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const currentIndex = enabled.findIndex((entry) => entry.item.value === current)
    if (currentIndex < 0 || enabled.length === 0) return
    let nextIndex = currentIndex
    if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = enabled.length - 1
    else if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % enabled.length
    else nextIndex = (currentIndex - 1 + enabled.length) % enabled.length
    const next = enabled[nextIndex]
    onChange(next.item.value)
    refs.current[next.index]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={['hig-segmented', fullWidth ? 'hig-segmented--full' : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      {items.map((item, index) => (
        <button
          key={item.value}
          ref={(node) => {
            refs.current[index] = node
          }}
          type="button"
          role="radio"
          aria-checked={item.value === value}
          disabled={item.disabled}
          tabIndex={item.value === value ? 0 : -1}
          className="hig-segmented__item"
          onClick={() => onChange(item.value)}
          onKeyDown={(event) => move(event, item.value)}
        >
          {item.icon ? <span className="hig-segmented__icon">{item.icon}</span> : null}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  )
}
