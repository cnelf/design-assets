import type { HTMLAttributes, ReactNode } from 'react'

export type TagTone = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone
  children: ReactNode
}

export function Tag({ tone = 'neutral', children, className, ...rest }: TagProps) {
  return (
    <span
      className={['sh-tag', `sh-tag--${tone}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </span>
  )
}
