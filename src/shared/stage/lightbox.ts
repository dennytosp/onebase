import { Values } from 'one/values'
import { useEffect, useState } from 'react'
import { easeTo, springTo } from '../motion/springs'

export type Rect = { left: number; top: number; width: number; height: number }
export type Lit = { id: string; from: Rect | null; closing?: boolean }

/**
 * One work opened over everything, tab bar included: the tile it came from grows into it, and it
 * shrinks back into that tile. `progress` 0 is the tile, 1 the open work. Any screen can open one.
 */
export const progress = Values.value(0)

/** How long a work takes to fly back into its tile. */
const CLOSE = 340

let lit: Lit | null = null
const listeners = new Set<() => void>()
const tell = () => {
  for (const listener of listeners) listener()
}

export function useLit() {
  const [now, setNow] = useState<{ lit: Lit | null }>({ lit })
  useEffect(() => {
    setNow({ lit })
    const listener = () => setNow({ lit })
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [])
  return now.lit
}

/** Opens a work from the box it is drawn in, read with getBoundingClientRect(). */
export function openWork(id: string, from: Rect | null, reduced = false) {
  progress.stopAnimation()
  progress.set(0)
  lit = { id, from }
  tell()
  if (reduced) progress.set(1)
  else void progress.setSource(springTo(1, 'morph'))
}

/** Shows another work in the open view: there is no tile to go back to any more. */
export function switchWork(id: string) {
  if (!lit || lit.closing) return
  lit = { id, from: null }
  tell()
}

export async function closeWork(reduced = false, velocity = 0) {
  if (!lit) return
  // While it shrinks back, touches go through to the screen under it: the next tap is never lost.
  const closing: Lit = { ...lit, closing: true }
  lit = closing
  tell()
  if (reduced) progress.set(0)
  else {
    // A timed ease lands on the tile at a known moment: a critically damped spring spends its last
    // quarter second creeping the final pixel while the tile's badges wait under the open view.
    // A flick only shortens the flight; it keeps the same landing.
    const landed = await progress.setSource(easeTo(0, velocity < -1 ? CLOSE * 0.75 : CLOSE))
    // Taken over mid-flight, by a finger or by another work opening: that one owns the stage now.
    if (!landed) return
  }
  if (lit !== closing) return
  lit = null
  tell()
}

export function rectOf(element: Element | null): Rect | null {
  const box = element?.getBoundingClientRect()
  if (!box || box.width <= 0) return null
  return { left: box.left, top: box.top, width: box.width, height: box.height }
}
