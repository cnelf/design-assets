import type { HTMLAttributes } from 'react'

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: boolean
}

export function Skeleton({ title = false, className, ...rest }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={['ra-skel', title ? 'ra-skel--title' : '', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
