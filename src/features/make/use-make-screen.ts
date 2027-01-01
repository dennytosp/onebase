import { useReducedMotion, useRouter, useSafeAreaInsets, useWindowSize } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useEffect, useMemo, useState } from 'react'
import { bag, hideKeyboard, onKeyboard, useStored, type Work, workOf } from '#services'
import { CLAMP, springTo } from '#shared'
import { useEditor } from './hooks/use-editor'
import { usePrint } from './hooks/use-print'
import { useSource } from './hooks/use-source'
import { apertureFor } from './lib/frame'

/** Room under the frame for the slip of controls, and above it for the bar. */
const SLIP = 340
const BAR = 64

/**
 * Make is the bag's till. The frame stays where it is from the first look to the print: the camera
 * fills it, the shot freezes in it, and the paper slip of the editor feeds up from under it.
 */
export function useMakeScreen() {
  const router = useRouter()
  const reduced = useReducedMotion()
  const screen = useWindowSize()
  const insets = useSafeAreaInsets()
  const frame = apertureFor(
    { width: screen.width, height: screen.height - insets.top - insets.bottom },
    SLIP + BAR,
  )
  const source = useSource()
  const editor = useEditor(frame, source.shot)
  const printer = usePrint()
  const [confirming, setConfirming] = useState(false)
  const kept = useStored(bag)
  const bagged = useMemo(
    () => kept.map(workOf).filter((work): work is Work => Boolean(work)),
    [kept],
  )

  // The slip feeds out when a picture lands, and back in on retake, from wherever it is.
  const feed = useValue(0)
  const shotIn = Boolean(source.shot)
  useEffect(() => {
    feed.stopAnimation()
    if (reduced) feed.set(shotIn ? 1 : 0)
    else void feed.setSource(springTo(shotIn ? 1 : 0, 'snap'))
  }, [feed, shotIn, reduced])
  const slipY = useInterpolate(feed, [0, 1], [SLIP, 0], CLAMP)
  const rowY = useInterpolate(feed, [0, 1], [0, 40], CLAMP)
  const rowOpacity = useInterpolate(feed, [0, 0.5], [1, 0], CLAMP)
  const dropY = useInterpolate(feed, [0, 1], [-28, 0], CLAMP)

  // The slip rides on the keyboard while the title is written, so Print stays in reach.
  const lift = useValue(0)
  useEffect(
    () =>
      onKeyboard((height) => {
        const to = -Math.max(height - insets.bottom, 0)
        lift.stopAnimation()
        if (reduced) lift.set(to)
        else void lift.setSource(springTo(to, 'snap'))
      }),
    [lift, insets.bottom, reduced],
  )

  const leave = () => {
    if (router.canGoBack()) router.back()
    else router.replace('/')
  }
  const dirty = Boolean(source.shot) && (editor.touched || !source.shot?.from)
  const close = () => {
    hideKeyboard()
    if (dirty && !printer.busy) setConfirming(true)
    else leave()
  }

  return {
    insets,
    frame,
    source,
    editor,
    bagged,
    shotMotion: { translateY: dropY },
    rowMotion: { translateY: rowY, opacity: rowOpacity },
    slipMotion: { translateY: slipY },
    liftMotion: { translateY: lift },
    close,
    confirming,
    keepEditing: () => setConfirming(false),
    discard: () => {
      setConfirming(false)
      leave()
    },
    // The slip feeds back in with the picture still on it; the frame empties once it is gone.
    retake: async () => {
      setConfirming(false)
      feed.stopAnimation()
      if (!reduced) await feed.setSource(springTo(0, 'snap'))
      source.retake()
    },
    print: () => {
      if (!source.shot) return
      void printer.print({
        shot: source.shot,
        pose: editor.pose(),
        frame,
        ink: editor.ink,
        kind: editor.kind,
        title: editor.title,
      })
    },
    busy: printer.busy,
    failed: printer.failed,
  }
}
