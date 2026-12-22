import type { HTMLAttributes, ReactNode } from 'react'

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  content: string
  placement?: 'left' | 'bottom' | 'right'
  children: ReactNode
}

/** CSS-only tooltip wrapper; keep the trigger focusable for keyboard users. */
export function Tooltip({ content, placement = 'left', children, className, ...rest }: TooltipProps) {
  const classes = ['cb-tooltip']
  if (placement !== 'left') classes.push('cb-tooltip--' + placement)
  if (className) classes.push(className)
  return (
    <span className={classes.join(' ')} data-tooltip={content} {...rest}>
      {children}
    </span>
  )
}
