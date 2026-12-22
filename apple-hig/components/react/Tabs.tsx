import { useRef, type KeyboardEvent } from 'react'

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

export function Tabs({ items, value, onChange, ariaLabel, className }: TabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const enabled = items
    .map((item, index) => ({ item, index }))
    .filter((entry) => !entry.item.disabled)

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: string) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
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
    <div className={['hig-tabs', className].filter(Boolean).join(' ')} role="tablist" aria-label={ariaLabel}>
      {items.map((item, index) => (
        <button
          key={item.value}
          ref={(node) => {
            refs.current[index] = node
          }}
          type="button"
          role="tab"
          className="hig-tab"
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
