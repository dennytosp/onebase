import type { ReactNode } from 'react'
import { palette } from '../theme/tokens'
import { type } from '../theme/type'

type ReceiptRowProps = { label: string; value?: ReactNode; strong?: boolean }

/** One line of a till receipt: the item on the left, its value on the right. */
export function ReceiptRow({ label, value, strong = false }: ReceiptRowProps) {
  const text = strong ? type.label : type.mono
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, minHeight: 24 }}>
      <span style={{ ...text, color: palette.ink, flexShrink: 0, textTransform: 'uppercase' }}>
        {label}
      </span>
      {value === undefined ? null : (
        // A long value wraps, right aligned, instead of running over its label or off the paper.
        <span style={{ ...text, color: palette.ink, flex: 1, minWidth: 0, textAlign: 'right' }}>
          {value}
        </span>
      )}
    </div>
  )
}
