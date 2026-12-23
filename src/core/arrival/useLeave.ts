import { useRouter } from 'one'
import { useCallback, useRef } from 'react'
import { springTo } from '../motion/springs'
import { thud } from '../platform/haptics'
import { arrival, departed, land } from './departure'

/** Leaves a feature the way it came: back onto its card. */
export function useLeave() {
  const router = useRouter()
  const leaving = useRef(false)

  return useCallback(async () => {
    if (leaving.current) return
    if (!router.canGoBack()) {
      router.replace('/')
      return
    }
    if (departed()) {
      leaving.current = true
      thud('soft')
      await arrival.setSource(springTo(0, 'leave'))
      land()
      // The card has to be on the screen again before the page is taken away from it.
      requestAnimationFrame(() => router.back())
      return
    }
    router.back()
  }, [router])
}
