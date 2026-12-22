import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
} from 'react'
import { Icon } from './Icon'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  indeterminate?: boolean
}

/** Native checkbox with token styling; the label wraps the full hit area. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, className, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, [])

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])

  return (
    <label className={['cb-checkbox', className].filter(Boolean).join(' ')}>
      <input
        ref={inputRef}
        type="checkbox"
        className="cb-checkbox__input"
        aria-checked={indeterminate ? 'mixed' : undefined}
        {...rest}
      />
      <span className="cb-checkbox__box" aria-hidden="true">
        <Icon name={indeterminate ? 'minus' : 'check'} size={12} strokeWidth={2.5} />
      </span>
      {label ? <span className="cb-checkbox__label">{label}</span> : null}
    </label>
  )
})
