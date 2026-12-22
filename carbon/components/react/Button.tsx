import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  loading?: boolean
  block?: boolean
}

function buttonClass(variant: ButtonVariant, size: ButtonSize, block: boolean, className?: string): string {
  const classes = ['cb-btn', 'cb-btn--' + variant]
  if (size !== 'md') classes.push('cb-btn--' + size)
  if (block) classes.push('cb-btn--block')
  if (className) classes.push(className)
  return classes.join(' ')
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  block = false,
  className,
  children,
  type = 'button',
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, block, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="cb-btn__spinner" aria-hidden="true" /> : icon}
      {children}
    </button>
  )
}
