import { Icon } from './Icon'

export interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  ariaLabel?: string
  className?: string
}

function pageItems(page: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1)
  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1])
  const sorted = Array.from(pages)
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b)
  const result: Array<number | 'ellipsis'> = []
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) result.push('ellipsis')
    result.push(value)
  })
  return result
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  ariaLabel = 'Pagination',
  className,
}: PaginationProps) {
  const safeTotal = Math.max(1, totalPages)
  const safePage = Math.min(Math.max(1, page), safeTotal)
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className="po-pagination">
        <li>
          <button
            type="button"
            className="po-page-btn"
            aria-label="Previous page"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
          >
            <Icon name="chevron-left" size="sm" />
          </button>
        </li>
        {pageItems(safePage, safeTotal).map((item, index) =>
          item === 'ellipsis' ? (
            <li key={'ellipsis-' + index} className="po-page-ellipsis" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className="po-page-btn"
                aria-current={item === safePage ? 'page' : undefined}
                aria-label={'Page ' + item}
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            className="po-page-btn"
            aria-label="Next page"
            disabled={safePage >= safeTotal}
            onClick={() => onPageChange(safePage + 1)}
          >
            <Icon name="chevron-right" size="sm" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
