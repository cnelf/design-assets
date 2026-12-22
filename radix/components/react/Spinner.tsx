export interface SpinnerProps {
  size?: 'md' | 'lg'
  label?: string
  className?: string
}

/** Inline loading indicator; pairs with aria-busy on the loading region. */
export function Spinner({ size = 'md', label = '加载中', className }: SpinnerProps) {
  const classes = ['ra-spinner']
  if (size === 'lg') classes.push('ra-spinner--lg')
  if (className) classes.push(className)
  return <span className={classes.join(' ')} role="status" aria-label={label} />
}
