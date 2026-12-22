import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> {
  pressed: boolean
  children: ReactNode
}

export function Chip({ pressed, children, className, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      type={type}
      className={['m3-chip', className].filter(Boolean).join(' ')}
      aria-pressed={pressed}
      {...rest}
    >
      {children}
    </button>
  )
}
