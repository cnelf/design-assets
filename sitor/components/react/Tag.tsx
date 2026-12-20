import type { HTMLAttributes, ReactNode } from 'react'

export type TagTone = 'fresh' | 'accent' | 'mastered' | 'plain'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone
  children: ReactNode
}

export function Tag({ tone = 'plain', children, className, ...rest }: TagProps) {
  return (
    <span
      className={['ds-tag', `ds-tag--${tone}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </span>
  )
}
