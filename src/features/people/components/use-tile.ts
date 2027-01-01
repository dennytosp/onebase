import { useReducedMotion } from 'one'
import { createRef, useMemo } from 'react'
import { openWork, rectOf } from '#shared'

/** A tile knows where it is drawn, so the opened work can grow out of it. */
export function useTile(id: string) {
  const reduced = useReducedMotion()
  const photo = useMemo(() => createRef<HTMLDivElement>(), [])
  const open = () => openWork(id, rectOf(photo.current), reduced)
  return { photo, open }
}
