import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'elevated' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconAfter?: ReactNode
  block?: boolean
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  'filled': 'm3-btn--filled',
  'tonal': 'm3-btn--tonal',
  'outlined': 'm3-btn--outlined',
  'text': 'm3-btn--text',
  'elevated': 'm3-btn--elevated',
  'danger': 'm3-btn--danger',
}

const SIZE_CLASS: Record<ButtonSize, string> = {
  'sm': 'm3-btn--sm',
  'md': '',
  'lg': 'm3-btn--lg',
}

export function Button({
  variant = 'filled',
  size = 'md',
  icon,
  iconAfter,
  block = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = ['m3-btn', VARIANT_CLASS[variant], SIZE_CLASS[size]]
  if (block) classes.push('m3-btn--block')
  if (className) classes.push(className)
  return (
    <button type={type} className={classes.filter(Boolean).join(' ')} {...rest}>
      {icon ? <span className="m3-btn__icon">{icon}</span> : null}
      {children}
      {iconAfter ? <span className="m3-btn__icon">{iconAfter}</span> : null}
    </button>
  )
}
