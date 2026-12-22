import type { HTMLAttributes, ReactNode } from 'react'

export type TagTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone
  children: ReactNode
}

export function Tag({ tone = 'neutral', children, className, ...rest }: TagProps) {
  return (
    <span
      className={['m3-tag', 'm3-tag--' + tone, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </span>
  )
}
