import type { KeyboardEvent } from 'react'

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

/** Accessible tab strip — arrow keys move focus, Enter/Space select. */
export function Tabs({ items, value, onChange, ariaLabel, className }: TabsProps) {
  const enabled = items.filter((item) => !item.disabled)

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: string) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const index = enabled.findIndex((item) => item.value === current)
    if (index < 0) return
    const delta = event.key === 'ArrowRight' ? 1 : -1
    const next = enabled[(index + delta + enabled.length) % enabled.length]
    if (next) onChange(next.value)
  }

  return (
    <div className={['sh-tabs', className].filter(Boolean).join(' ')} role="tablist" aria-label={ariaLabel}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          className="sh-tab"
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
