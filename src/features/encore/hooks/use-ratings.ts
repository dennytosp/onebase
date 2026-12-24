import { useCallback, useState } from 'react'
import { tick } from '#services'
import type { Act } from '../data'

/** The stars of every act, and those given to the one in the middle. */
export function useRatings(act: Act) {
  const [given, setGiven] = useState<Readonly<Record<string, number>>>({})
  const starsOf = (item: Act) => given[item.id] ?? item.stars
  const stars = starsOf(act)

  const rate = useCallback(
    (next: number) => {
      if (next === stars) return
      tick()
      setGiven((was) => ({ ...was, [act.id]: next }))
    },
    [act.id, stars],
  )

  return { starsOf, rate }
}
