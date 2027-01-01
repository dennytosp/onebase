import { usePathname, useReducedMotion, useRouter, useWindowSize } from 'one'
import { Gestures, useGesture } from 'one/gestures'
import { useDerive, useInterpolate, useValue } from 'one/values'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { account, personOf, removePost, useStored, workOf, works } from '#services'
import {
  CLAMP,
  closeWork,
  counterScale,
  easeTo,
  flightFrom,
  heroBox,
  ratioOf,
  springTo,
  switchWork,
  useLit,
  workProgress,
} from '#shared'

/** Pulling the picture down this far closes it. */
const PULL = 140

/**
 * The opened work: the tile grows into the picture, a slip of paper with its details rises under it,
 * and pulling the picture down, or the close button, puts it back in its tile.
 */
export function useWorkView() {
  const lit = useLit()
  const reduced = useReducedMotion()
  const router = useRouter()
  const screen = useWindowSize()
  const work = lit ? workOf(lit.id) : undefined
  const ratio = work ? ratioOf(work.width, work.height) : 1
  const hero = heroBox(screen, ratio)
  const flight = lit?.from
    ? flightFrom(lit.from, hero)
    : { sx: 0.92, sy: 0.92, scale: 0.92, dx: 0, dy: hero.height / 3 }

  const p = workProgress
  const { sx, sy, scale } = flight
  const frameX = useInterpolate(p, [0, 1], [sx, 1], CLAMP)
  const frameY = useInterpolate(p, [0, 1], [sy, 1], CLAMP)
  const motion = {
    translateX: useInterpolate(p, [0, 1], [flight.dx, 0], CLAMP),
    translateY: useInterpolate(p, [0, 1], [flight.dy, 0], CLAMP),
    scaleX: frameX,
    scaleY: frameY,
  }
  // The picture undoes the frame's stretch, so it only ever grows evenly.
  const picture = {
    scaleX: useDerive(() => counterScale(scale, frameX.get(), p.get()), [scale, frameX, p]),
    scaleY: useDerive(() => counterScale(scale, frameY.get(), p.get()), [scale, frameY, p]),
  }
  // The dark comes up in the first half: the gallery is never left a muddy grey for long.
  const mat = useInterpolate(p, [0, 0.55], [0, 1], CLAMP)
  // The paper rides only the last part of the move: it is gone first when the picture flies home,
  // so the tile lands on the gallery, not under a slab of paper.
  const rise = useInterpolate(p, [0.4, 1], [screen.height - hero.height, 0], CLAMP)
  // With a tile to land on, the picture hands over to it in the last few percent: the tile is back
  // under it by then (useLeftBehind), the two are the same picture, and the tile's bag button shows
  // the moment it lands instead of waiting out the ease's tail. With no tile, it fades as it shrinks.
  const fade = useInterpolate(p, lit?.from ? [0.01, 0.04] : [0, 0.25], [0, 1], CLAMP)

  const pull = useGesture(
    Gestures.pan({
      enabled: Boolean(lit && !lit.closing),
      activeOffsetY: [-10, 10],
      onStart: () => p.stopAnimation(),
      onChange: (event) => {
        const down = Math.max(0, event.translation.y)
        p.set(1 - down / (screen.height * 0.9))
      },
      onEnd: (event) => {
        const down = Math.max(0, event.translation.y)
        if (down > PULL || event.velocity.y > 900) {
          void closeWork(reduced, -event.velocity.y / screen.height)
        } else {
          p.stopAnimation()
          // Back to fully open, carrying the finger's speed.
          void p.setSource(springTo(1, 'morph', -event.velocity.y / screen.height))
        }
      },
    }),
  )

  // A route change under an open work (the browser's Back, a link) takes the work away with it.
  const path = usePathname()
  const openedOn = useRef(path)
  useEffect(() => {
    if (!lit) openedOn.current = path
    else if (path !== openedOn.current) void closeWork(true)
  }, [lit, path])

  // Another work opened from More by comes up over the last one instead of cutting to it.
  const swap = useValue(1)
  const switched = Boolean(lit && !lit.from)
  const workId = work?.id
  // Before paint: the new work must never show one frame at full strength first.
  useLayoutEffect(() => {
    if (!switched || !workId) return
    swap.stopAnimation()
    if (reduced) return
    swap.set(0)
    void swap.setSource(easeTo(1, 240))
  }, [swap, switched, workId, reduced])
  const shown = useDerive(() => fade.get() * swap.get(), [fade, swap])

  const me = useStored(account)
  const mine = Boolean(work && me && work.maker === me.handle)
  const maker = work ? personOf(work.maker) : undefined
  const more = useMemo(
    () => (work ? works.filter((other) => other.maker === work.maker && other.id !== work.id) : []),
    [work],
  )

  return {
    work,
    hero,
    closing: Boolean(lit?.closing),
    motion: { ...motion, opacity: shown },
    picture,
    mat,
    // Opaque paper rising from below: nothing is ever read through it.
    paper: { translateY: rise, opacity: swap },
    pull,
    maker,
    more,
    close: () => void closeWork(reduced),
    open: (id: string) => switchWork(id),
    mine,
    profile: () => {
      if (!work) return
      void closeWork(true)
      router.push(`/people/${work.maker}` as never)
    },
    remove: () => {
      if (!work) return
      const id = work.id
      void closeWork(reduced).then(() => removePost(id))
    },
    message: () => {
      if (!work) return
      void closeWork(true)
      router.push(`/chat/${work.maker}` as never)
    },
  }
}
