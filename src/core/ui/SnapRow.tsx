import * as UI from 'one/ui'
import { type ReactNode, useMemo } from 'react'
import { space } from '../theme/tokens'

type SnapRowProps = {
  children: ReactNode
  count: number
  /** Width of one item. All of them are equal. */
  item: number
  height: number
  gap?: number
  /** Room before the first and after the last item. */
  inset?: number
  style?: One.CSSProperties
}

/** A native row to swipe sideways. It always stops with an item at the inset, never in between. */
export function SnapRow({
  children,
  count,
  item,
  height,
  gap = space.md,
  inset = space.xl,
  style,
}: SnapRowProps) {
  const stops = useMemo(
    () => Array.from({ length: count }, (_, index) => index * (item + gap)),
    [count, gap, item],
  )
  return (
    <UI.Scroll
      axis="x"
      snapOffsets={stops}
      deceleration="fast"
      showsHorizontalScrollIndicator={false}
      style={{ height, ...style }}
    >
      <div style={{ display: 'flex', gap, paddingInline: inset }}>{children}</div>
    </UI.Scroll>
  )
}
