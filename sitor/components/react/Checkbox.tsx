import { forwardRef, type InputHTMLAttributes } from 'react'
import { Icon } from './Icon'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

/** Native checkbox with token styling; label text is wrapped so hit area covers it. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, ...rest },
  ref,
) {
  return (
    <label className={['ds-checkbox', className].filter(Boolean).join(' ')}>
      <input ref={ref} type="checkbox" className="ds-checkbox__input" {...rest} />
      <span className="ds-checkbox__box" aria-hidden="true">
        <Icon name="check" size={12} strokeWidth={2.5} />
      </span>
      {label ? <span className="ds-checkbox__label">{label}</span> : null}
    </label>
  )
})
