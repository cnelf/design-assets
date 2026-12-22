import { forwardRef, type SelectHTMLAttributes } from 'react'
import { Icon } from './Icon'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean
  placeholder?: string
}

/** Native select with a token-styled chevron. Options come from children. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid = false, placeholder, className, children, ...rest },
  ref,
) {
  return (
    <span className={['po-select-wrap', className].filter(Boolean).join(' ')}>
      <select ref={ref} className="po-select" aria-invalid={invalid || undefined} {...rest}>
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {children}
      </select>
      <Icon name="chevron-down" size="sm" className="po-select__chevron" />
    </span>
  )
})
