import { useInterpolate, useValue, Values } from 'one/values'
import { useEffect, useRef, useState } from 'react'
import { Confetti } from '../canvas/Confetti'
import { celebrate } from '../lib/haptics'
import { useToggleValue } from '../motion/useToggleValue'
import { palette } from '../theme/tokens'
import { type } from '../theme/type'
import { Icon } from './Icon'
import type { IconName } from './icons'
import { Pressable } from './Pressable'

export type ActionState = 'idle' | 'busy' | 'done'

type ActionButtonProps = {
  state: ActionState
  label: string
  doneLabel: string
  onPress: () => void
  width: number
  height?: number
  testId?: string
  icon?: IconName
  background?: string
  color?: string
  doneBackground?: string
  doneColor?: string
  /** Throws paper when the work is done. */
  party?: boolean
}

const CLAMP = { left: 'clamp', right: 'clamp' } as const

/**
 * A button that shows what came of the tap: it draws together into a circle while it works,
 * opens again in another color and draws a check. Two caps move and a middle stretches, so
 * the round ends are never flattened.
 */
export function ActionButton(props: ActionButtonProps) {
  const {
    state,
    label,
    doneLabel,
    onPress,
    width,
    height = 56,
    testId,
    icon,
    party = false,
  } = props
  const { background = palette.white, color = palette.ink } = props
  const { doneBackground = '#34d399', doneColor = '#04231a' } = props
  const cap = height / 2
  const busy = useToggleValue(state === 'busy', 'morph')
  const done = useToggleValue(state === 'done', 'morph')
  const [fire, setFire] = useState(0)
  const was = useRef(state)

  useEffect(() => {
    if (was.current !== 'done' && state === 'done') {
      celebrate()
      if (party) setFire((count) => count + 1)
    }
    was.current = state
  }, [party, state])

  const reach = useInterpolate(busy, [0, 1], [width / 2 - cap, 0])
  const back = useInterpolate(busy, [0, 1], [cap - width / 2, 0])
  const middle = useInterpolate(busy, [0, 1], [1, 0.001])
  const words = useInterpolate(Values.add(busy, done), [0, 0.45], [1, 0], CLAMP)
  const ring = useInterpolate(busy, [0.6, 1], [0, 1], CLAMP)
  const check = useInterpolate(done, [0.4, 1], [0, 1], CLAMP)
  const checkY = useInterpolate(done, [0, 1], [14, 0])
  const paint = {
    position: 'absolute',
    top: 0,
    height,
    backgroundColor: state === 'done' ? doneBackground : background,
    transition: 'background-color 320ms ease',
  } satisfies One.CSSProperties
  const end = { ...paint, left: '50%', marginLeft: -cap, width: height, borderRadius: cap } as const

  return (
    <div style={{ position: 'relative', width, height }}>
      {party ? <Confetti fire={fire} /> : null}
      <Pressable
        label={state === 'done' ? doneLabel : label}
        testId={testId}
        onPress={state === 'busy' ? undefined : onPress}
        style={{ position: 'relative', width, height }}
      >
        <span motion={{ translateX: back }} style={end} />
        <span motion={{ translateX: reach }} style={end} />
        <span motion={{ scaleX: middle }} style={{ ...paint, left: cap, width: width - height }} />
        <span motion={{ opacity: words }} style={{ ...middled, color }}>
          {icon ? <Icon name={icon} size={18} color={color} /> : null}
          <span style={{ ...type.label, fontSize: 16 }}>{label}</span>
        </span>
        <span motion={{ opacity: ring }} style={middled}>
          <Spinner size={height * 0.42} color={color} on={state === 'busy'} />
        </span>
        <span
          motion={{ opacity: check, translateY: checkY }}
          style={{ ...middled, color: doneColor }}
        >
          <Icon name="check" size={20} color={doneColor} weight={2.6} />
          <span style={{ ...type.label, fontSize: 16 }}>{doneLabel}</span>
        </span>
      </Pressable>
    </div>
  )
}

/** Three quarters of a ring. It turns only while something is being waited for. */
function Spinner({ size, color, on }: { size: number; color: string; on: boolean }) {
  const turn = useValue(0)
  useEffect(() => {
    if (!on) return
    turn.setSource(
      Values.timeline(
        [
          { at: 0, value: 0 },
          { at: 900, value: Math.PI * 2 },
        ],
        { iterations: Number.POSITIVE_INFINITY },
      ),
    )
    return () => turn.stopAnimation()
  }, [on, turn])
  return (
    <span motion={{ rotate: turn }} style={{ display: 'block', width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.5a9.5 9.5 0 1 1-9.5 9.5"
          fill="none"
          stroke={color}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

const middled = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
} satisfies One.CSSProperties
