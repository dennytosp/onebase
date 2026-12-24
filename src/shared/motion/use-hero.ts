import { Gestures, useGesture } from 'one/gestures'
import { useInterpolate, useValue, type Value, Values } from 'one/values'
import { useEffect, useMemo } from 'react'
import { clamp } from './physics'
import { easeTo, springTo } from './springs'
import { useToggleValue } from './use-toggle-value'

type Amount = Value<number> | number

/** Where the center of an element is, and how it lies there. */
export type Spot = { x: Amount; y: Amount; scale: Amount; rotate: Amount }

type PullOptions = {
  enabled: boolean
  /** Points the finger travels until letting go closes it. */
  reach: number
  onClose: () => void
}

export type Pull = { x: Value<number>; y: Value<number>; away: Value<number> }

/** `from` at 0 and `to` at 1. Either end may be moving. */
export function blend(from: Amount, to: Amount, by: Value<number>) {
  return Values.add(from, Values.multiply(Values.subtract(to, from), by))
}

/** A finger holding the open element. One per screen, shared by everything that can open. */
export function usePull({ enabled, reach, onClose }: PullOptions) {
  const x = useValue(0)
  const y = useValue(0)
  const away = useValue(0)

  useEffect(() => {
    if (!enabled) return
    x.set(0)
    y.set(0)
    away.set(0)
  }, [away, enabled, x, y])

  const drag = useGesture(
    Gestures.pan({
      enabled,
      minDist: 4,
      onStart: () => {
        x.stopAnimation()
        y.stopAnimation()
        away.stopAnimation()
      },
      onChange: ({ translation }) => {
        x.set(translation.x)
        y.set(translation.y)
        away.set(clamp(Math.hypot(translation.x, translation.y) / reach, 0, 1))
      },
      onEnd: ({ velocity }) => {
        if (away.get() > 0.4 || Math.hypot(velocity.x, velocity.y) > 900) {
          onClose()
          return
        }
        away.setSource(easeTo(0, 360))
        x.setSource(springTo(0, 'morph', velocity.x))
        y.setSource(springTo(0, 'morph', velocity.y))
      },
    }),
  )

  return useMemo(() => ({ x, y, away, drag }), [away, drag, x, y])
}

type HeroOptions = {
  open: boolean
  /** Its place in the layout, which may keep moving while it is open. */
  rest: Spot
  hero: { x: number; y: number; scale: number }
  pull: Pull
}

/**
 * Grows an element from its place in a layout into a large one and back. It is never
 * swapped for a copy, so there is no frame in which the two can disagree.
 */
export function useHero({ open, rest, hero, pull }: HeroOptions) {
  const lift = useToggleValue(open, 'morph')
  const shrink = useInterpolate(pull.away, [0, 1], [hero.scale, hero.scale * 0.66])
  const lean = useInterpolate(pull.x, [-400, 400], [-0.2, 0.2])

  const motion = useMemo(
    () => ({
      translateX: blend(rest.x, Values.add(pull.x, hero.x), lift),
      translateY: blend(rest.y, Values.add(pull.y, hero.y), lift),
      scale: blend(rest.scale, shrink, lift),
      rotate: blend(rest.rotate, lean, lift),
    }),
    [hero.x, hero.y, lean, lift, pull.x, pull.y, rest, shrink],
  )

  return { motion, lift }
}
