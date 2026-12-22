import type { ButtonHTMLAttributes } from 'react'

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
}

/** Toggle switch rendered as a button with role="switch". */
export function Switch({
  checked,
  onCheckedChange,
  label,
  className,
  disabled,
  ...rest
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      className={['po-switch', className].filter(Boolean).join(' ')}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      {...rest}
    />
  )
}
