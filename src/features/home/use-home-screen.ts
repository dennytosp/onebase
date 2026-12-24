import { useWindowSize } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useMemo } from 'react'
import { CLAMP, space } from '#shared'
import { useSplash } from './hooks/use-splash'
import { homeGrid } from './lib/card'

/** The logic of the home screen: the launch, the way it comes forward, and its grid. */
export function useHomeScreen() {
  const { width } = useWindowSize()
  const grid = useMemo(() => homeGrid(width - space.lg * 2), [width])
  const scrollY = useValue(0)
  const splash = useSplash()
  // Eased by its stops: quick at first, and settled when the mark arrives.
  const translateY = useInterpolate(splash.time, [0.5, 0.65, 0.8, 1], [90, 34, 8, 0], CLAMP)
  const scale = useInterpolate(splash.time, [0.5, 0.65, 0.8, 1], [0.9, 0.96, 0.99, 1], CLAMP)

  return { grid, scrollY, splash, entrance: { translateY, scale } }
}
