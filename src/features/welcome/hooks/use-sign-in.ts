import type { useRouter } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { type RefObject, useState } from 'react'
import { celebrate, cleanHandle, interests, isHandle, signIn, thud } from '#services'
import { CLAMP, deg, partCover, shutCover, springTo } from '#shared'
import { handleFrom } from '../lib/pages'

type Options = {
  receipt: RefObject<HTMLDivElement | null>
  width: number
  height: number
  reduced: boolean
  router: ReturnType<typeof useRouter>
}

type Stage = 'tucked' | 'sheet' | 'stamped'

/**
 * Pulling the last slip out of the bag: the receipt grows from where it is tucked into a sheet of
 * till paper that fills the screen, and the form is printed on it. Stamping it signs in: the stamp
 * lands, the bag shuts over everything and opens again on the gallery.
 */
export function useSignIn({ receipt, width, height, reduced, router }: Options) {
  const [stage, setStage] = useState<Stage>('tucked')
  const [from, setFrom] = useState({ dx: 0, dy: 0, sx: 1, sy: 1 })
  const morph = useValue(0)
  const translateX = useInterpolate(morph, [0, 1], [from.dx, 0], CLAMP)
  const translateY = useInterpolate(morph, [0, 1], [from.dy, 0], CLAMP)
  const scaleX = useInterpolate(morph, [0, 1], [from.sx, 1], CLAMP)
  const scaleY = useInterpolate(morph, [0, 1], [from.sy, 1], CLAMP)
  const rotate = useInterpolate(morph, [0, 1], [deg(-2), 0], CLAMP)
  // The form prints while the paper is still growing, so the sheet is never a blank white page.
  const printed = useInterpolate(morph, [0.35, 0.85], [0, 1], CLAMP)
  const lines = useInterpolate(morph, [0.35, 0.85], [18, 0], CLAMP)

  const stamp = useValue(0)
  const stampScale = useInterpolate(stamp, [0, 1], [1.6, 1], CLAMP)
  const stampOpacity = useInterpolate(stamp, [0, 0.35], [0, 1], CLAMP)

  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [edited, setEdited] = useState(false)
  const [tried, setTried] = useState(false)
  const shownHandle = edited ? handle : handleFrom(name)
  const nameError = name.trim().length < 2 ? 'Write the name people know you by.' : null
  const handleError = isHandle(shownHandle) ? null : '3 to 20 letters, digits, dots or _.'

  const pull = () => {
    const box = receipt.current?.getBoundingClientRect()
    if (box && box.width > 0) {
      setFrom({
        dx: box.left + box.width / 2 - width / 2,
        dy: box.top + box.height / 2 - height / 2,
        sx: box.width / width,
        sy: box.height / height,
      })
    }
    setStage('sheet')
    morph.stopAnimation()
    morph.set(0)
    thud('light')
    if (reduced) morph.set(1)
    else void morph.setSource(springTo(1, 'morph'))
  }

  const tuck = async () => {
    if (stage !== 'sheet') return
    if (!reduced) await morph.setSource(springTo(0, 'morph'))
    setStage('tucked')
  }

  const submit = async () => {
    setTried(true)
    if (nameError || handleError || stage !== 'sheet') return
    setStage('stamped')
    celebrate()
    if (!reduced) await stamp.setSource(springTo(1, 'pop'))
    else stamp.set(1)
    await new Promise<void>((done) => setTimeout(() => done(), reduced ? 0 : 520))
    if (!reduced) await shutCover()
    signIn(name, shownHandle, interests.get())
    router.replace('/')
    setTimeout(() => void partCover(), reduced ? 0 : 160)
  }

  return {
    stage,
    pull,
    tuck,
    submit,
    sheet: { translateX, translateY, scaleX, scaleY, rotate },
    print: { opacity: printed, translateY: lines },
    stampMotion: { scale: stampScale, opacity: stampOpacity },
    name,
    setName: (text: string) => setName(text.slice(0, 40)),
    handle: shownHandle,
    setHandle: (text: string) => {
      setEdited(true)
      setHandle(cleanHandle(text))
    },
    nameError: tried ? nameError : null,
    handleError: tried || edited ? handleError : null,
  }
}
