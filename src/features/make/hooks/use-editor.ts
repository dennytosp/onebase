import { useReducedMotion } from 'one'
import { Gestures, useGesture } from 'one/gestures'
import { useValue } from 'one/values'
import { useEffect, useMemo, useRef, useState } from 'react'
import { type Kind, type Treatment, tick } from '#services'
import { bounded, springTo } from '#shared'
import { coverScale, MAX_ZOOM, type Pose, type Size, settle, slack, zoomAround } from '../lib/frame'
import type { Shot } from './use-source'

/**
 * The frame's pose: drag moves the picture, pinch zooms it round the fingers, and on release it
 * springs to the nearest pose that shows no paper. Buttons do the same for anyone who cannot pinch.
 */
export function useEditor(frame: Size, shot: Shot | null) {
  const reduced = useReducedMotion()
  const x = useValue(0)
  const y = useValue(0)
  const zoom = useValue(1)
  const [ink, setInk] = useState<Treatment>('original')
  const [kind, setKind] = useState<Kind>('fashion')
  const [title, setTitle] = useState('')
  const [touched, setTouched] = useState(false)
  const start = useRef<Pose>({ zoom: 1, x: 0, y: 0 })
  const photo: Size = shot ? { width: shot.width, height: shot.height } : frame

  const pose = (): Pose => ({ zoom: zoom.get(), x: x.get(), y: y.get() })
  const go = (next: Pose) => {
    for (const [value, to] of [
      [x, next.x],
      [y, next.y],
      [zoom, next.zoom],
    ] as const) {
      value.stopAnimation()
      if (reduced) value.set(to)
      else void value.setSource(springTo(to, 'snap'))
    }
  }
  const rest = () => go(settle(pose(), photo, frame))

  // A new picture starts centred, filling the frame, with a fresh title.
  useEffect(() => {
    x.set(0)
    y.set(0)
    zoom.set(1)
    setTouched(false)
    setTitle(shot?.title ? `Reprint of ${shot.title}` : '')
    if (shot?.kind) setKind(shot.kind)
  }, [shot, x, y, zoom])

  const grab = () => {
    for (const value of [x, y, zoom]) value.stopAnimation()
    start.current = pose()
    setTouched(true)
  }
  const pan = Gestures.pan({
    enabled: Boolean(shot),
    onStart: grab,
    onChange: (event) => {
      const room = slack(photo, frame, zoom.get())
      x.set(bounded(start.current.x + event.translation.x, -room.x, room.x, frame.width))
      y.set(bounded(start.current.y + event.translation.y, -room.y, room.y, frame.height))
    },
    onEnd: rest,
  })
  const pinch = Gestures.pinch({
    enabled: Boolean(shot),
    onStart: grab,
    onChange: (event) => {
      const next = Math.min(MAX_ZOOM * 1.15, Math.max(0.85, start.current.zoom * event.scale))
      const focal = { x: event.focal.x - frame.width / 2, y: event.focal.y - frame.height / 2 }
      const moved = zoomAround(start.current, next, focal)
      zoom.set(moved.zoom)
      x.set(moved.x)
      y.set(moved.y)
    },
    onEnd: rest,
  })
  const crop = useGesture(Gestures.simultaneous(pan, pinch))

  const base = coverScale(photo, frame)
  const size = useMemo(
    () => ({ width: photo.width * base, height: photo.height * base }),
    [photo.width, photo.height, base],
  )

  const step = (by: number) => {
    setTouched(true)
    go(settle(zoomAround(pose(), zoom.get() * by, { x: 0, y: 0 }), photo, frame))
  }

  return {
    crop,
    picture: { translateX: x, translateY: y, scale: zoom },
    size,
    pose,
    ink,
    setInk: (next: Treatment) => {
      tick()
      setTouched(true)
      setInk(next)
    },
    kind,
    setKind: (next: Kind) => {
      tick()
      setKind(next)
    },
    title,
    setTitle: (next: string) => {
      setTouched(true)
      setTitle(next.slice(0, 48))
    },
    zoomIn: () => step(1.25),
    zoomOut: () => step(0.8),
    reset: () => go({ zoom: 1, x: 0, y: 0 }),
    touched,
  }
}
