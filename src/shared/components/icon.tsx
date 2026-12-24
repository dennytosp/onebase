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
  color = '#ffffff',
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
      style={{ flexShrink: 0 }}
    >
      <path
        d={glyph.d}
        fill={painted ? color : 'none'}
        stroke={color}
        strokeWidth={glyph.width ?? weight}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
