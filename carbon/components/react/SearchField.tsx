import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
  value: string
  onValueChange: (value: string) => void
  label: string
  icon?: ReactNode
}

export function SearchField({
  value,
  onValueChange,
  label,
  icon = <Icon name="search" size="sm" />,
  className,
  placeholder,
  ...rest
}: SearchFieldProps) {
  const id = useId()
  return (
    <div className={['cb-search', className].filter(Boolean).join(' ')}>
      <span className="cb-search__icon">{icon}</span>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder ?? label}
        onChange={(event) => onValueChange(event.target.value)}
        {...rest}
      />
    </div>
  )
}
