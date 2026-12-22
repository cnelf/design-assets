import type { KeyboardEvent, ReactNode } from 'react'

export interface TableColumn<Row> {
  key: keyof Row & string
  header: ReactNode
  align?: 'left' | 'center' | 'right'
  render?: (row: Row) => ReactNode
}

export interface TableProps<Row> {
  columns: TableColumn<Row>[]
  rows: Row[]
  rowKey: (row: Row) => string
  caption?: string
  dense?: boolean
  selectedKey?: string
  onRowClick?: (row: Row) => void
  emptyMessage?: string
  className?: string
}

export function Table<Row>({
  columns,
  rows,
  rowKey,
  caption,
  dense = false,
  selectedKey,
  onRowClick,
  emptyMessage = '暂无数据',
  className,
}: TableProps<Row>) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: Row) => {
    if (!onRowClick) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onRowClick(row)
    }
  }

  return (
    <div className={['fl-table-wrap', className].filter(Boolean).join(' ')}>
      <table className={['fl-table', dense ? 'fl-table--dense' : ''].filter(Boolean).join(' ')}>
        {caption ? <caption className="fl-table__caption">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={column.align ? 'fl-table__align--' + column.align : undefined}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="fl-table__empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const key = rowKey(row)
              const selected = selectedKey === key
              return (
                <tr
                  key={key}
                  aria-selected={selected || undefined}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  onKeyDown={onRowClick ? (event) => handleKeyDown(event, row) : undefined}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={column.align ? 'fl-table__align--' + column.align : undefined}
                    >
                      {column.render ? column.render(row) : (row[column.key] as unknown as ReactNode)}
                    </td>
                  ))}
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}
