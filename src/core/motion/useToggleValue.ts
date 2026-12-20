import { useValue } from 'one/values'
import { useEffect, useRef } from 'react'
import { type SpringName, springTo } from './springs'

/** A 0 to 1 value that springs whenever `on` flips. It never animates on mount. */
export function useToggleValue(on: boolean, spring: SpringName = 'morph') {
  const target = on ? 1 : 0
  const progress = useValue(target)
  const previous = useRef(target)

  useEffect(() => {
    if (previous.current === target) return
    previous.current = target
    progress.setSource(springTo(target, spring))
  }, [progress, spring, target])

  return progress
}
