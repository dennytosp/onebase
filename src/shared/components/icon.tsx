import { palette } from '../theme/tokens'
import { type IconName, icons } from './icons'

type IconProps = {
  name: IconName
  size?: number
  color?: string
  /** Paints the shape, for selected states. */
  solid?: boolean
  weight?: number
}

type Glyph = { d: string; fill?: boolean; width?: number }

export function Icon({
  name,
  size = 22,
  color = palette.ink,
  solid = false,
  weight = 1.8,
}: IconProps) {
  const glyph: Glyph = icons[name]
  const painted = solid || glyph.fill === true

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flexShrink: 0, color }}
    >
      <path
        d={glyph.d}
        fill={painted ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={glyph.width ?? weight}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
