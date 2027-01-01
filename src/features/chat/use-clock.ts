import { useEffect, useState } from 'react'
import { nextAfter } from './lib/replies'

/** The time, read again only when one of `times` comes due: answers land without a ticking timer. */
export function useClock(times: readonly number[]) {
  const [now, setNow] = useState(Date.now())
  const next = nextAfter(times, now)
  useEffect(() => {
    if (next === undefined) return
    const timer = setTimeout(() => setNow(Date.now()), Math.max(0, next - Date.now()) + 16)
    return () => clearTimeout(timer)
  }, [next])
  return now
}
