import type { HTMLAttributes } from 'react'

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  src?: string
  alt?: string
  fallback: string
  size?: 'sm' | 'md' | 'lg'
}

export function Avatar({ src, alt = '', fallback, size = 'md', className, ...rest }: AvatarProps) {
  const classes = ['hig-avatar']
  if (size === 'sm') classes.push('hig-avatar--sm')
  if (size === 'lg') classes.push('hig-avatar--lg')
  if (className) classes.push(className)
  return (
    <span
      className={classes.join(' ')}
      role={!src ? 'img' : undefined}
      aria-label={!src ? fallback : alt || undefined}
      {...rest}
    >
      {src ? <img src={src} alt={alt} /> : fallback.slice(0, 2)}
    </span>
  )
}
