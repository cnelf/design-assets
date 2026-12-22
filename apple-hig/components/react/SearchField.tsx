import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: string
  onValueChange: (value: string) => void
  label: string
  icon?: ReactNode
}

export function SearchField({
  value,
  onValueChange,
  label,
  icon,
  className,
  ...rest
}: SearchFieldProps) {
  const id = useId()
  return (
    <div className={['hig-search', className].filter(Boolean).join(' ')}>
      {icon}
      <label htmlFor={id} className="hig-sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        placeholder={label}
        onChange={(event) => onValueChange(event.target.value)}
        {...rest}
      />
    </div>
  )
}
