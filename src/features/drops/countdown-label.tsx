import { palette, radius, type } from '#shared'

type CountdownLabelProps = { number: string; words: string; size?: 'card' | 'sheet' }

const sizes = {
  card: { number: 132, numberLine: 112, words: 34, pad: 14 },
  sheet: { number: 96, numberLine: 82, words: 26, pad: 12 },
} as const

/**
 * The countdown stamped in red on a slip of till paper pasted over the photo, so it shouts the same
 * way over a white shirt or a black room.
 */
export function CountdownLabel({ number, words, size = 'card' }: CountdownLabelProps) {
  const scale = sizes[size]
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: 12,
        bottom: 12,
        maxWidth: 'calc(100% - 24px)',
        boxSizing: 'border-box',
        padding: `${scale.pad}px ${scale.pad + 2}px ${scale.pad - 4}px`,
        backgroundColor: palette.paper,
        borderRadius: radius.sm,
        transform: 'rotate(-2deg)',
        transformOrigin: 'left bottom',
        boxShadow: '0 1px 0 rgba(22, 19, 15, 0.18)',
      }}
    >
      <p
        style={{
          ...type.poster,
          fontSize: scale.number,
          lineHeight: `${scale.numberLine}px`,
          color: palette.red,
          whiteSpace: 'nowrap',
        }}
      >
        {number}
      </p>
      <p
        style={{
          ...type.poster,
          fontSize: scale.words,
          lineHeight: `${scale.words + 2}px`,
          color: palette.red,
          whiteSpace: 'nowrap',
        }}
      >
        {words}
      </p>
    </div>
  )
}
