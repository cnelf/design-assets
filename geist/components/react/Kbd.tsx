import type { HTMLAttributes, ReactNode } from 'react'

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
}

export function Kbd({ children, className, ...rest }: KbdProps) {
  return (
    <kbd className={['ge-kbd', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </kbd>
  )
}
