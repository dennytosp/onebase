import { usePathname, useReducedMotion, useSafeAreaInsets, useWindowSize } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useEffect, useMemo, useState } from 'react'
import { releaseLaunch } from '#services'
import { CLAMP, easeBetween, space } from '#shared'
import { flight } from '../lib/splash'
import { land, useLanded } from './use-landed'

/**
 * The still screen fades out over about a third of a second once it is let go. The mark flies only
 * after that, so the still mark never shows beside the flying one.
 */
const REST = 450
const FLIGHT = 480

/**
 * The launch: the app draws the mark exactly where the still launch screen has it, lets the still
 * one go, and flies its mark to its place on the home tab while the ground fades. Opened by a link
 * to another tab, or with Reduce Motion on, the app simply appears.
 */
export function useSplash() {
  const [first] = useState(usePathname())
  const reduced = useReducedMotion()
  const landed = useLanded()
  const plays = first === '/' && !reduced && !landed

  const { width, height } = useWindowSize()
  const { top } = useSafeAreaInsets()
  const path = useMemo(
    () => flight({ width, height, top }, { left: space.xl, top: top + space.lg }),
    [height, top, width],
  )

  const progress = useValue(0)
  const dx = useInterpolate(progress, [0, 1], [path.dx, 0], CLAMP)
  const dy = useInterpolate(progress, [0, 1], [path.dy, 0], CLAMP)
  const scale = useInterpolate(progress, [0, 1], [1, path.scale], CLAMP)
  const ground = useInterpolate(progress, [0.1, 0.8], [1, 0], CLAMP)

  useEffect(() => {
    if (!plays) {
      releaseLaunch()
      land()
      return
    }
    // The splash has been committed with the same mark the still screen shows: the still one can go.
    // Not after a requestAnimationFrame: no frame is asked for while the still screen is up.
    releaseLaunch()
    let timer = setTimeout(() => {
      progress.setSource(easeBetween(1, FLIGHT))
      timer = setTimeout(land, FLIGHT + 32)
    }, REST)
    return () => clearTimeout(timer)
  }, [plays, progress])

  return { plays, box: path.box, motion: { translateX: dx, translateY: dy, scale }, ground }
}
