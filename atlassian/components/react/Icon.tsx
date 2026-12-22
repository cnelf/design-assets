import type { JSX, SVGAttributes } from 'react'
import { ICON_NODES, type IconName } from '../../icons/icon-nodes'

const SIZE_MAP = {
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
} as const

export type IconSize = keyof typeof SIZE_MAP | number

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
  /** Icon name from the bundled Lucide subset. */
  name: IconName
  /** Named size or pixel size. */
  size?: IconSize
  /** Accessible label. Omit for decorative icons so they are hidden from AT. */
  label?: string
  /** Stroke width override. */
  strokeWidth?: number
}

/** Renders one icon from the bundled Lucide subset as inline SVG. */
export function Icon({
  name,
  size = 'md',
  label,
  strokeWidth = 1.75,
  className,
  ...rest
}: IconProps) {
  const pixels = typeof size === 'number' ? size : SIZE_MAP[size]
  const decorative = !label
  return (
    <svg
      className={['at-icon', className].filter(Boolean).join(' ')}
      width={pixels}
      height={pixels}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={decorative ? undefined : 'img'}
      aria-label={label}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      {...rest}
    >
      {ICON_NODES[name].map(([tag, attrs], index) => {
        const Node = tag as keyof JSX.IntrinsicElements
        return <Node key={index} {...(attrs as Record<string, string>)} />
      })}
    </svg>
  )
}
