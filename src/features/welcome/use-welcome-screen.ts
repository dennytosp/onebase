import { useReducedMotion, useRouter, useWindowSize } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useEffect, useRef, useState } from 'react'
import { interests, papers, tick, useStored, workOf } from '#services'
import { CLAMP, easeBetween, mouthFor } from '#shared'
import { useSignIn } from './hooks/use-sign-in'
import { useSlipFeed } from './hooks/use-slip-feed'
import { INTERESTS, SLIPS } from './lib/pages'

/** The still launch screen fades for about a third of a second; the bag opens after it. */
const REST = 420
const OPEN = 760
const HERO = 'above-ground'

/**
 * The welcome happens inside the bag. It opens on a photograph seen from below, a receipt rises
 * from its bottom wall and prints three slips; the last one, pulled out, becomes the sign-in sheet.
 */
export function useWelcomeScreen() {
  const reduced = useReducedMotion()
  const router = useRouter()
  const { width, height } = useWindowSize()
  const mouth = mouthFor(width, height)

  const open = useValue(0)
  const seal = useInterpolate(open, [0, 0.4], [1, 0], CLAMP)
  const sealScale = useInterpolate(open, [0, 0.4], [1, 0.8], CLAMP)
  const photoScale = useInterpolate(open, [0, 1], [1.12, 1], CLAMP)
  const printed = useInterpolate(open, [0.45, 1], [0, 1], CLAMP)
  const rise = useInterpolate(open, [0.35, 1], [height * 0.6, 0], CLAMP)

  useEffect(() => {
    if (reduced) {
      open.set(1)
      return
    }
    const timer = setTimeout(() => void open.setSource(easeBetween(1, OPEN)), REST)
    return () => clearTimeout(timer)
  }, [open, reduced])

  const [page, setPage] = useState(0)
  const feed = useSlipFeed(page, reduced)
  const chosen = useStored(interests)
  const choose = (label: string) => {
    tick()
    interests.set((now) =>
      now.includes(label) ? now.filter((other) => other !== label) : [...now, label],
    )
  }

  const receipt = useRef<HTMLDivElement>(null)
  const sign = useSignIn({ receipt, width, height, reduced, router })

  // A slip still feeding takes no second tap: a double tap must not skip a slip.
  const busy = useRef(false)
  const settle = () => {
    if (busy.current) return false
    busy.current = true
    setTimeout(() => {
      busy.current = false
    }, 360)
    return true
  }
  const next = () => {
    if (!settle()) return
    tick()
    if (page < SLIPS.length - 1) setPage(page + 1)
    else sign.pull()
  }
  const back = () => {
    if (!settle()) return
    tick()
    setPage(Math.max(0, page - 1))
  }

  const photo = workOf(HERO)
  return {
    width,
    height,
    mouth,
    paper: papers[0],
    photo,
    open,
    seal: { opacity: seal, scale: sealScale },
    photoMotion: { scale: photoScale },
    receiptMotion: { translateY: rise, opacity: printed },
    farMotion: { opacity: printed },
    page,
    count: SLIPS.length,
    slip: SLIPS[page] ?? SLIPS[0],
    feed,
    interests: INTERESTS,
    chosen,
    choose,
    next,
    back,
    receipt,
    sign,
  }
}
