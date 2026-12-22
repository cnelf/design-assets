import type { ReactNode } from 'react'

export interface TableColumn {
  key: string
  header: ReactNode
  align?: 'left' | 'right' | 'center'
  width?: string | number
}

export interface TableRow {
  id: string
  cells: ReactNode[]
  selected?: boolean
}

export interface TableProps {
  columns: TableColumn[]
  rows: TableRow[]
  caption?: ReactNode
  compact?: boolean
  empty?: ReactNode
  toolbar?: ReactNode
  pagination?: ReactNode
  className?: string
}

/** Data table with caption, alignment, selection, compact density, empty state and slots. */
export function Table({
  columns,
  rows,
  caption,
  compact = false,
  empty = 'No results',
  toolbar,
  pagination,
  className,
}: TableProps) {
  return (
    <div className={['at-table-wrap', className].filter(Boolean).join(' ')}>
      {toolbar ? <div className="at-table__toolbar">{toolbar}</div> : null}
      <div className="at-table__scroller">
        <table className={['at-table', compact ? 'at-table--compact' : ''].filter(Boolean).join(' ')}>
          {caption ? <caption className="at-table__caption">{caption}</caption> : null}
          <thead className="at-table__head">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  style={{ textAlign: column.align ?? 'left', width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className={['at-table__row', row.selected ? 'at-table__row--selected' : '']
                    .filter(Boolean)
                    .join(' ')}
                >
                  {columns.map((column, index) => {
                    const cellClasses = ['at-table__cell']
                    if (column.align === 'right') cellClasses.push('at-table__cell--numeric')
                    if (column.align === 'center') cellClasses.push('at-table__cell--center')
                    return (
                      <td key={column.key} className={cellClasses.join(' ')}>
                        {row.cells[index]}
                      </td>
                    )
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td className="at-table__empty" colSpan={Math.max(columns.length, 1)}>
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pagination ? <div className="at-table__pagination">{pagination}</div> : null}
    </div>
  )
}
