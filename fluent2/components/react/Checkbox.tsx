import { forwardRef, type InputHTMLAttributes } from 'react'
import { Icon } from './Icon'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, ...rest },
  ref,
) {
  return (
    <label className={['fl-checkbox', className].filter(Boolean).join(' ')}>
      <input ref={ref} type="checkbox" className="fl-checkbox__input" {...rest} />
      <span className="fl-checkbox__box" aria-hidden="true">
        <Icon name="check" size={12} strokeWidth={2.5} />
      </span>
      {label ? <span className="fl-checkbox__label">{label}</span> : null}
    </label>
  )
})
