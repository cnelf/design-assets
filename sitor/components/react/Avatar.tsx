export interface AvatarProps {
  src?: string
  alt?: string
  fallback: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/** Avatar with image or initials fallback. */
export function Avatar({ src, alt = '', fallback, size = 'md', className }: AvatarProps) {
  const classes = ['ds-avatar']
  if (size === 'sm') classes.push('ds-avatar--sm')
  if (size === 'lg') classes.push('ds-avatar--lg')
  if (className) classes.push(className)
  return (
    <span className={classes.join(' ')} aria-label={src ? alt : fallback}>
      {src ? <img src={src} alt={alt} /> : fallback.slice(0, 2)}
    </span>
  )
}
