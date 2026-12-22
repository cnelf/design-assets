export interface ProgressProps {
  value?: number
  max?: number
  label?: string
  showValue?: boolean
  indeterminate?: boolean
  className?: string
}

export function Progress({
  value = 0,
  max = 100,
  label,
  showValue = false,
  indeterminate = false,
  className,
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const percent = Math.round((clamped / safeMax) * 100)
  return (
    <div
      className={['m3-progress', indeterminate ? 'm3-progress--indeterminate' : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className="m3-progress__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuetext={indeterminate ? label || '加载中' : undefined}
      >
        <div className="m3-progress__bar" style={{ width: percent + '%' }} />
      </div>
      {showValue && !indeterminate ? <span className="m3-progress__value">{percent}%</span> : null}
    </div>
  )
}
