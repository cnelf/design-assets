export interface SpinnerProps {
  size?: 'md' | 'lg'
  label?: string
  className?: string
}

export function Spinner({ size = 'md', label = '加载中', className }: SpinnerProps) {
  const classes = ['fl-spinner']
  if (size === 'lg') classes.push('fl-spinner--lg')
  if (className) classes.push(className)
  return <span className={classes.join(' ')} role="status" aria-label={label} />
}
