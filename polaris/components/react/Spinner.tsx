export interface SpinnerProps {
  size?: 'md' | 'lg'
  label?: string
  className?: string
}

/** Inline loading indicator; pair with aria-busy on the loading region. */
export function Spinner({ size = 'md', label = 'Loading', className }: SpinnerProps) {
  const classes = ['po-spinner']
  if (size === 'lg') classes.push('po-spinner--lg')
  if (className) classes.push(className)
  return <span className={classes.join(' ')} role="status" aria-label={label} />
}
