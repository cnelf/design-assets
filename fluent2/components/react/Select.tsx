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
    <span className={['fl-select-wrap', className].filter(Boolean).join(' ')}>
      <select
        ref={ref}
        className="fl-select"
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
      <Icon name="chevron-down" size="sm" className="fl-select__chevron" />
    </span>
  )
})
