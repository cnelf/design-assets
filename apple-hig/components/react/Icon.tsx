import { createElement, type SVGAttributes } from 'react'
import { ICON_NODES, type IconName } from '../../icons/icon-nodes'

export type IconSize = 'sm' | 'md' | 'lg' | 'xl' | number

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
  name: IconName
  size?: IconSize
  label?: string
  strokeWidth?: number
}

const SIZE_MAP: Record<Exclude<IconSize, number>, number> = {
  sm: 13,
  md: 17,
  lg: 20,
  xl: 26,
}

export function Icon({ name, size = 'md', label, strokeWidth = 1.75, className, ...rest }: IconProps) {
  const px = typeof size === 'number' ? size : SIZE_MAP[size]
  const decorative = !label
  const classes = ['hig-icon', className].filter(Boolean).join(' ')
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
      {ICON_NODES[name].map(([tag, attrs], index) =>
        createElement(tag as string, { key: index, ...(attrs as Record<string, string>) }),
      )}
    </svg>
  )
}
