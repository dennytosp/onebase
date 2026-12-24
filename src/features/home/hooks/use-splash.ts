import { useReducedMotion } from 'one'
import { useValue, Values } from 'one/values'
import { useCallback, useEffect, useRef, useState } from 'react'
import { canDraw, releaseLaunch } from '#services'
import { easeTo } from '#shared'
import { SPLASH_MS } from '../lib/splash'

const loaded = Date.now()
const LINEAR = [0, 0, 1, 1] as const
let seen = false

/** Plays once, when the home screen is the first thing the app shows. */
export function useSplash() {
  const still = useReducedMotion()
  const [playing, setPlaying] = useState(
    () => !seen && !still && canDraw() && Date.now() - loaded < 3000,
  )
  const time = useValue(playing ? 0 : 1)

  const started = useRef(false)

  /** Called with the first drawn frame, which looks exactly like the launch screen over it. */
  const start = useCallback(() => {
    if (started.current) return
    started.current = true
    seen = true
    requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        releaseLaunch()
        await time.setSource(Values.timing(1, { duration: SPLASH_MS, easing: LINEAR }))
        if (time.get() >= 1) setPlaying(false)
      })
    })
  }, [time])

  useEffect(() => {
    if (!playing) releaseLaunch()
  }, [playing])

  const skip = useCallback(async () => {
    await time.setSource(easeTo(1, 450))
    setPlaying(false)
  }, [time])

  return { playing, time, start, skip }
}
