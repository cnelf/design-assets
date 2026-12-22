import type { HTMLAttributes } from 'react'

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical'
}

export function Separator({ orientation = 'horizontal', className, ...rest }: SeparatorProps) {
  const classes = [
    'sh-divider',
    orientation === 'vertical' ? 'sh-divider--vertical' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return <div role="separator" aria-orientation={orientation} className={classes} {...rest} />
}
