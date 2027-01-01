import { useReducedMotion } from 'one'
import { useEffect } from 'react'
import { account, releaseLaunch } from '#services'
import { hideCover, partCover } from '#shared'

/**
 * The still launch screen fades out over about a third of a second once it is let go; the walls
 * part only after that, so the still seal never shows beside the moving one.
 */
const REST = 420

/**
 * At launch the cover draws the shut bag exactly as the still screen does, then lets the still one
 * go. Signed in, the bag parts onto the gallery. Not signed in, the welcome draws the same shut bag
 * under the cover and parts it itself, so the cover simply leaves.
 */
export function useLaunch() {
  const reduced = useReducedMotion()
  useEffect(() => {
    releaseLaunch()
    if (!account.get()) {
      hideCover()
      return
    }
    if (reduced) {
      hideCover()
      return
    }
    const timer = setTimeout(() => void partCover(), REST)
    return () => clearTimeout(timer)
  }, [reduced])
}
