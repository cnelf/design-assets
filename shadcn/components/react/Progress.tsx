export interface ProgressProps {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  className?: string
}

/** Linear progress bar with an accessible progressbar role. */
export function Progress({ value, max = 100, label, showValue = false, className }: ProgressProps) {
  const safeMax = max > 0 ? max : 100
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const percent = Math.round((clamped / safeMax) * 100)
  return (
    <div className={['sh-progress', className].filter(Boolean).join(' ')}>
      <div
        className="sh-progress__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
      >
        <div className="sh-progress__bar" style={{ width: `${percent}%` }} />
      </div>
      {showValue ? <span className="sh-progress__value">{percent}%</span> : null}
    </div>
  )
}
