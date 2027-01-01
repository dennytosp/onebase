import type { CameraHandle } from 'one'
import { createRef, useEffect, useMemo, useState } from 'react'
import { askCamera, type Kind, pickPhoto, thud, workOf } from '#services'

/** A picture in the frame, from the camera, the library or a work kept in the bag. */
export type Shot = {
  uri: string
  width: number
  height: number
  from?: string
  title?: string
  kind?: Kind
}

export type CameraState =
  'inactive' | 'permission-required' | 'unavailable' | 'ready' | 'unsupported' | 'failed'

const DEAD: CameraState[] = ['unsupported', 'unavailable', 'failed']
const STALL = 4000

/** Where the picture comes from. The camera is asked for only when the person taps Camera. */
export function useSource() {
  const camera = useMemo(() => createRef<CameraHandle>(), [])
  const [shot, setShot] = useState<Shot | null>(null)
  const [live, setLive] = useState(false)
  const [state, setState] = useState<CameraState>('inactive')
  const [denied, setDenied] = useState(false)
  const [facing, setFacing] = useState<'back' | 'front'>('back')
  const [picking, setPicking] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)

  // A camera that never comes up (a browser with none, a stream that stalls) says so instead of
  // leaving a black frame: after a few seconds without a picture it counts as unavailable.
  const waiting = live && !shot && state !== 'ready' && !DEAD.includes(state)
  useEffect(() => {
    if (!waiting) return
    const timer = setTimeout(() => setState('unavailable'), STALL)
    return () => clearTimeout(timer)
  }, [waiting])

  const start = async () => {
    const granted = await askCamera().catch(() => false)
    setDenied(!granted)
    setLive(granted)
  }

  const shoot = async () => {
    if (state !== 'ready') return
    const picture = await camera.current?.takePicture({ quality: 0.9 })
    if (!picture) return
    thud('medium')
    setShot({ uri: picture.uri, width: picture.width, height: picture.height })
  }

  const library = async () => {
    if (picking) return
    setPicking(true)
    try {
      const picked = await pickPhoto()
      if (picked) setShot(picked)
    } finally {
      setPicking(false)
    }
  }

  const fromBag = (id: string) => {
    const work = workOf(id)
    setBagOpen(false)
    if (!work) return
    thud('light')
    setShot({
      uri: work.src,
      width: work.width,
      height: work.height,
      from: id,
      title: work.title,
      kind: work.kind,
    })
  }

  return {
    camera,
    shot,
    // The stream runs only while nothing is in the frame: retaking turns it back on.
    cameraOn: live && !shot,
    cameraDead: DEAD.includes(state),
    state,
    denied,
    facing,
    flip: () => setFacing((now) => (now === 'back' ? 'front' : 'back')),
    onState: setState,
    start,
    shoot,
    library,
    picking,
    bagOpen,
    setBagOpen,
    fromBag,
    retake: () => setShot(null),
  }
}
