export interface AvatarProps {
  src?: string
  alt?: string
  fallback: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/** Avatar with image or initials fallback. */
export function Avatar({ src, alt = '', fallback, size = 'md', className }: AvatarProps) {
  const classes = ['at-avatar']
  if (size === 'sm') classes.push('at-avatar--sm')
  if (size === 'lg') classes.push('at-avatar--lg')
  if (className) classes.push(className)
  return (
    <span className={classes.join(' ')} aria-label={src ? alt || fallback : fallback}>
      {src ? <img src={src} alt={alt} /> : fallback.slice(0, 2).toUpperCase()}
    </span>
  )
}
