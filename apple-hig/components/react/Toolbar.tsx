import { useRef, type KeyboardEvent, type ReactNode } from 'react'

export interface ToolbarProps {
  ariaLabel: string
  children: ReactNode
  className?: string
}

export function Toolbar({ ariaLabel, children, className }: ToolbarProps) {
  const toolbarRef = useRef<HTMLDivElement>(null)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    const controls = Array.from(
      toolbarRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), [href]') ?? [],
    )
    if (controls.length === 0) return
    event.preventDefault()
    const current = controls.indexOf(document.activeElement as HTMLElement)
    let next = 0
    if (event.key === 'End') next = controls.length - 1
    else if (event.key === 'ArrowRight') next = current < 0 ? 0 : (current + 1) % controls.length
    else if (event.key === 'ArrowLeft') next = current <= 0 ? controls.length - 1 : current - 1
    controls[next]?.focus()
  }

  return (
    <div
      ref={toolbarRef}
      className={['hig-toolbar', className].filter(Boolean).join(' ')}
      role="toolbar"
      aria-label={ariaLabel}
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  )
}
