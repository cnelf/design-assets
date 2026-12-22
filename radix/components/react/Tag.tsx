import type { HTMLAttributes, ReactNode } from 'react'

export type TagTone = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone
  children: ReactNode
}

export function Tag({ tone = 'neutral', children, className, ...rest }: TagProps) {
  return (
    <span
      className={['ra-tag', `ra-tag--${tone}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </span>
  )
}
