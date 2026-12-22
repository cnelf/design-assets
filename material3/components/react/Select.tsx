import { forwardRef, type SelectHTMLAttributes } from 'react'
import { Icon } from './Icon'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid = false, className, children, ...rest },
  ref,
) {
  return (
    <span className={['m3-select-wrap', className].filter(Boolean).join(' ')}>
      <select
        ref={ref}
        className="m3-select"
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
      <Icon name="chevron-down" size="sm" className="m3-select__chevron" />
    </span>
  )
})
