export type DiffLine =
  | { type: 'context'; content: string }
  | { type: 'add'; content: string }
  | { type: 'del'; content: string }
  | { type: 'hunk'; content: string }

export interface DiffBlockProps {
  lines: DiffLine[]
  label: string
  className?: string
}

const SIGN = { context: ' ', add: '+', del: '-', hunk: '@' } as const
const MODIFIER = { context: '', add: '--add', del: '--del', hunk: '--hunk' } as const

export function DiffBlock({ lines, label, className }: DiffBlockProps) {
  return (
    <div className={['pr-diff', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
      {lines.map((line, index) => (
        <div key={index} className={['pr-diff__line', MODIFIER[line.type] && `pr-diff__line${MODIFIER[line.type]}`].filter(Boolean).join(' ')}>
          <span className="pr-diff__sign" aria-hidden="true">{SIGN[line.type]}</span>
          <code>{line.content}</code>
        </div>
      ))}
    </div>
  )
}
