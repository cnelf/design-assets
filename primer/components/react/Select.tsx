import { forwardRef, type SelectHTMLAttributes } from 'react'
import { Icon } from './Icon'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean
  placeholder?: string
}

/** Native select with a token-styled chevron. Options come from children. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid = false, className, children, ...rest },
  ref,
) {
  return (
    <span className={['pr-select-wrap', className].filter(Boolean).join(' ')}>
      <select
        ref={ref}
        className="pr-select"
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
      <Icon name="chevron-down" size="sm" className="pr-select__chevron" />
    </span>
  )
})
