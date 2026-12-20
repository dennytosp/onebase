import { useInterpolate, useValue } from 'one/values'
import { useLayoutEffect, useRef, useState } from 'react'
import { deg } from '../motion/physics'
import { springTo } from '../motion/springs'
import { Icon } from './Icon'
import type { IconName } from './icons'

type SwapIconProps = { name: IconName; size: number; color?: string; solid?: boolean }

const CLAMP = { left: 'clamp', right: 'clamp' } as const

/** Turns from one icon into the next when its name changes. */
export function SwapIcon({ name, size, color, solid }: SwapIconProps) {
  const [pair, setPair] = useState({ now: name, before: name })
  if (pair.now !== name) setPair({ now: name, before: pair.now })
  const turn = useValue(1)
  const shown = useRef(name)

  useLayoutEffect(() => {
    if (shown.current === pair.now) return
    shown.current = pair.now
    turn.set(0)
    turn.setSource(springTo(1, 'morph'))
  }, [pair.now, turn])

  const into = {
    opacity: useInterpolate(turn, [0.3, 0.9], [0, 1], CLAMP),
    scale: useInterpolate(turn, [0, 1], [0.5, 1]),
    rotate: useInterpolate(turn, [0, 1], [deg(-60), 0]),
  }
  const out = {
    opacity: useInterpolate(turn, [0, 0.5], [1, 0], CLAMP),
    scale: useInterpolate(turn, [0, 1], [1, 0.5], CLAMP),
    rotate: useInterpolate(turn, [0, 1], [0, deg(60)]),
  }

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {pair.before === pair.now ? null : (
        <div motion={out} style={{ position: 'absolute', inset: 0 }}>
          <Icon name={pair.before} size={size} color={color} solid={solid} />
        </div>
      )}
      <div motion={into} style={{ position: 'absolute', inset: 0 }}>
        <Icon name={pair.now} size={size} color={color} solid={solid} />
      </div>
    </div>
  )
}
