import type { HTMLAttributes, TableHTMLAttributes } from 'react'

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  wrapperProps?: HTMLAttributes<HTMLDivElement>
}

export function Table({ wrapperProps, className, ...rest }: TableProps) {
  return (
    <div {...wrapperProps} className={['ge-table-wrap', wrapperProps?.className].filter(Boolean).join(' ')}>
      <table className={['ge-table', className].filter(Boolean).join(' ')} {...rest} />
    </div>
  )
}
