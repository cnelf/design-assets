import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconAfter?: ReactNode
  block?: boolean
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  'primary': 'fl-btn--primary',
  'secondary': 'fl-btn--secondary',
  'subtle': 'fl-btn--subtle',
  'ghost': 'fl-btn--ghost',
  'danger': 'fl-btn--danger',
}

const SIZE_CLASS: Record<ButtonSize, string> = {
  'sm': 'fl-btn--sm',
  'md': '',
  'lg': 'fl-btn--lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconAfter,
  block = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = ['fl-btn', VARIANT_CLASS[variant], SIZE_CLASS[size]]
  if (block) classes.push('fl-btn--block')
  if (className) classes.push(className)
  return (
    <button type={type} className={classes.filter(Boolean).join(' ')} {...rest}>
      {icon ? <span className="fl-btn__icon">{icon}</span> : null}
      {children}
      {iconAfter ? <span className="fl-btn__icon">{iconAfter}</span> : null}
    </button>
  )
}
