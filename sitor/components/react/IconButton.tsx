import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required accessible name; also used as the hover/focus tooltip. */
  label: string
  icon: ReactNode
  large?: boolean
}

export function IconButton({
  label,
  icon,
  large = false,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  const classes = ['ds-icon-btn', large ? 'ds-icon-btn--lg' : '', className ?? '']
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      aria-label={label}
      data-label={label}
      title={label}
      {...rest}
    >
      {icon}
    </button>
  )
}
