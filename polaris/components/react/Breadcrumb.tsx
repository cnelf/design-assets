export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  ariaLabel?: string
  className?: string
}

/** Semantic breadcrumb navigation. The final item is marked aria-current. */
export function Breadcrumb({ items, ariaLabel = 'Breadcrumb', className }: BreadcrumbProps) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className="po-breadcrumb">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={item.label + '-' + index} className="po-breadcrumb__item">
              {item.href && !last ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <span className={last ? 'po-breadcrumb__current' : undefined} aria-current={last ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
              {!last ? (
                <span className="po-breadcrumb__separator" aria-hidden="true">
                  /
                </span>
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
