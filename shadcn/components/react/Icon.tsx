import type { JSX, SVGAttributes } from 'react'
import { ICON_NODES, type IconName } from '../../icons/icon-nodes'

export type IconSize = 'sm' | 'md' | 'lg' | 'xl' | number

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
  /** Icon name from the bundled Lucide subset (see icons/manifest.json). */
  name: IconName
  /** Pixel size. Named sizes map to 14 / 17 / 19 / 26. */
  size?: IconSize
  /** Accessible label. Omit for decorative icons — they are hidden from AT. */
  label?: string
  /** Stroke width override; default 1.75. */
  strokeWidth?: number
}

const SIZE_MAP: Record<Exclude<IconSize, number>, number> = { sm: 14, md: 17, lg: 19, xl: 26 }

/** Renders one icon from the bundled Lucide subset as inline SVG. */
export function Icon({ name, size = 'md', label, strokeWidth = 1.75, className, ...rest }: IconProps) {
  const px = typeof size === 'number' ? size : SIZE_MAP[size]
  const decorative = !label
  const classes = ['sh-icon', className].filter(Boolean).join(' ')

  return (
    <svg
      className={classes}
      width={px}
      height={px}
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
        const Tag = tag as keyof JSX.IntrinsicElements
        return <Tag key={index} {...(attrs as Record<string, string>)} />
      })}
    </svg>
  )
}
