import { useInterpolate, type Value, Values } from 'one/values'
import { useMemo } from 'react'
import { Icon, Pressable, RollingNumber, type, useToggleValue } from '#core'
import { BUTTON, type EncoreLayout } from '../lib/layout'
import { colors } from '../theme'
import { Ring } from './Ring'

type PillButtonProps = {
  own: Value<number>
  layout: EncoreLayout
  label: string
  /** What it costs. The figures roll, the word before them stays. */
  price: number | null
  busy: boolean
  done: boolean
  active: boolean
  onPress: () => void
}

const CLAMP = { left: 'clamp', right: 'clamp' } as const
const CAP = BUTTON / 2

/**
 * A pill that gets wider. Scaling one would flatten its round ends, so it is two caps that
 * move apart and a middle that stretches between them. While it is busy the caps meet.
 */
export function PillButton(props: PillButtonProps) {
  const { own, layout, label, price, busy, done, active, onPress } = props
  const { card, page } = layout.button
  const translateY = useInterpolate(own, [0, 1], [card.y, page.y])
  const wide = useInterpolate(own, [0, 1], [card.width / 2 - CAP, page.width / 2 - CAP])
  const middle = page.width - BUTTON
  const stretch = useInterpolate(own, [0, 1], [(card.width - BUTTON) / middle, 1])
  const waiting = useToggleValue(busy)
  const words = useInterpolate(waiting, [0, 0.45], [1, 0], CLAMP)
  const ring = useInterpolate(waiting, [0.6, 1], [0, 1], CLAMP)
  const { reach, back, scaleX } = useMemo(() => {
    const left = Values.subtract(1, waiting)
    const half = Values.multiply(wide, left)
    return {
      reach: half,
      back: Values.multiply(half, -1),
      scaleX: Values.clamp(Values.multiply(stretch, left), 0.001, 2),
    }
  }, [stretch, waiting, wide])
  const finished = useToggleValue(done, 'pop')
  const check = useInterpolate(finished, [0, 1], [0.2, 1])
  const shown = useInterpolate(finished, [0, 0.4], [0, 1], CLAMP)
  const shift = useInterpolate(finished, [0, 1], [-13, 0])
  const paint = {
    position: 'absolute',
    top: 0,
    height: BUTTON,
    backgroundColor: done ? colors.done : colors.ink,
    transition: 'background-color 260ms ease',
  } satisfies One.CSSProperties
  const cap = { ...paint, left: '50%', marginLeft: -CAP, width: BUTTON, borderRadius: CAP } as const

  return (
    <div
      motion={{ translateY }}
      style={{
        position: 'absolute',
        left: (layout.width - page.width) / 2,
        top: 0,
        width: page.width,
        height: BUTTON,
        pointerEvents: active ? 'auto' : 'none',
      }}
    >
      <Pressable
        label={label}
        testId={active ? 'encore-action' : undefined}
        onPress={onPress}
        style={{ position: 'relative', width: '100%', height: BUTTON }}
      >
        <span motion={{ translateX: back }} style={cap} />
        <span motion={{ translateX: reach }} style={cap} />
        <span motion={{ scaleX }} style={{ ...paint, left: CAP, width: middle }} />
        <span
          motion={{ translateX: shift, opacity: words }}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            color: colors.paper,
          }}
        >
          <span motion={{ scale: check, opacity: shown }} style={{ width: 20, height: 20 }}>
            <Icon name="check" size={20} color={colors.paper} />
          </span>
          <span style={{ ...type.label, display: 'flex', fontSize: 16 }}>
            {price === null ? label : 'Buy for $'}
            {price === null ? null : <RollingNumber value={price} size={18} />}
          </span>
        </span>
        <span
          motion={{ opacity: ring }}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ring on={busy} />
        </span>
      </Pressable>
    </div>
  )
}
