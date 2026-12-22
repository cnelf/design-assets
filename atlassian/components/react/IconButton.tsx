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
  const classes = ['at-icon-btn']
  if (size !== 'md') classes.push('at-icon-btn--' + size)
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
