import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required accessible name; also used as the hover/focus tooltip. */
  label: string
  icon: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export function IconButton({
  label,
  icon,
  size = 'md',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  const classes = ['cb-icon-btn']
  if (size !== 'md') classes.push('cb-icon-btn--' + size)
  if (className) classes.push(className)
  return (
    <button
      type={type}
      className={classes.join(' ')}
      aria-label={label}
      data-label={label}
      title={label}
      {...rest}
    >
      {icon}
    </button>
  )
}
