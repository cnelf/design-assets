import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'plain' | 'destructive'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconAfter?: ReactNode
  block?: boolean
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  'primary': 'hig-btn--primary',
  'secondary': 'hig-btn--secondary',
  'plain': 'hig-btn--plain',
  'destructive': 'hig-btn--destructive',
}

const SIZE_CLASS: Record<ButtonSize, string> = {
  'sm': 'hig-btn--sm',
  'md': '',
  'lg': 'hig-btn--lg',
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
  const classes = ['hig-btn', VARIANT_CLASS[variant], SIZE_CLASS[size]]
  if (block) classes.push('hig-btn--block')
  if (className) classes.push(className)
  return (
    <button type={type} className={classes.filter(Boolean).join(' ')} {...rest}>
      {icon ? <span className="hig-btn__icon">{icon}</span> : null}
      {children}
      {iconAfter ? <span className="hig-btn__icon">{iconAfter}</span> : null}
    </button>
  )
}
