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
    <label className={['hig-checkbox', className].filter(Boolean).join(' ')}>
      <input ref={ref} type="checkbox" className="hig-checkbox__input" {...rest} />
      <span className="hig-checkbox__box" aria-hidden="true">
        <Icon name="check" size={12} strokeWidth={2.5} />
      </span>
      {label ? <span className="hig-checkbox__label">{label}</span> : null}
    </label>
  )
})
