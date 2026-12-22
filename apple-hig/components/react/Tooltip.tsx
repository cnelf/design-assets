import type { HTMLAttributes, ReactNode } from 'react'

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  content: string
  placement?: 'left' | 'bottom'
  children: ReactNode
}

export function Tooltip({ content, placement = 'left', children, className, ...rest }: TooltipProps) {
  const classes = ['hig-tooltip']
  if (placement === 'bottom') classes.push('hig-tooltip--bottom')
  if (className) classes.push(className)
  return (
    <span className={classes.join(' ')} data-tooltip={content} {...rest}>
      {children}
    </span>
  )
}
