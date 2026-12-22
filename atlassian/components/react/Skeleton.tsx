import type { HTMLAttributes } from 'react'

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: boolean
}

export function Skeleton({ title = false, className, ...rest }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={['at-skel', title ? 'at-skel--title' : '', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}
