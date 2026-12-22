import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  label: string
  icon: ReactNode
  large?: boolean
}

export function IconButton({ label, icon, large = false, className, type = 'button', title, ...rest }: IconButtonProps) {
  const classes = ['hig-icon-btn']
  if (large) classes.push('hig-icon-btn--lg')
  if (className) classes.push(className)
  return (
    <button
      type={type}
      className={classes.join(' ')}
      aria-label={label}
      title={title ?? label}
      data-label={label}
      {...rest}
    >
      {icon}
    </button>
  )
}
