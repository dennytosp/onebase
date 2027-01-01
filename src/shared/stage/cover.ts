import { Values } from 'one/values'
import { useEffect, useState } from 'react'
import { easeBetween } from '../motion/springs'

/**
 * The bag that lies over the whole app: shut at launch, parted to show the gallery, shut again
 * when the person signs in or out, so every change of who is here happens inside the bag.
 * 0 shut, 2 gone past the edges (BagWalls' scale).
 */
export const cover = Values.value(0)

let shown = true
const listeners = new Set<() => void>()
const tell = () => {
  for (const listener of listeners) listener()
}

export function useCoverShown() {
  const [now, setNow] = useState(shown)
  useEffect(() => {
    setNow(shown)
    const listener = () => setNow(shown)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [])
  return now
}

/** Puts the shut bag over everything at once, as the screen under it already shows. */
export function showShut() {
  cover.stopAnimation()
  cover.set(0)
  shown = true
  tell()
}

/** Takes the cover away with nothing moving: the screen under it draws the same bag. */
export function hideCover() {
  shown = false
  tell()
}

const PART = 620
const SHUT = 420

/** Parts the walls past the edges, then lets go of the cover. */
export async function partCover() {
  await cover.setSource(easeBetween(2, PART))
  hideCover()
}

/** Brings the walls in from the edges until they meet. */
export async function shutCover() {
  cover.stopAnimation()
  cover.set(2)
  shown = true
  tell()
  await cover.setSource(easeBetween(0, SHUT))
}
