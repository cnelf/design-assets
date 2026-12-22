import type { HTMLAttributes, ReactNode } from 'react'

export interface CodeBlockProps extends HTMLAttributes<HTMLPreElement> {
  children: ReactNode
}

export function CodeBlock({ children, className, ...rest }: CodeBlockProps) {
  const lines = String(children).split('\n')
  return (
    <pre className={['ge-code', className].filter(Boolean).join(' ')} {...rest}>
      <code>
        {lines.map((line, index) => (
          <span key={index} className="ge-code__line">
            {line || ' '}
          </span>
        ))}
      </code>
    </pre>
  )
}
