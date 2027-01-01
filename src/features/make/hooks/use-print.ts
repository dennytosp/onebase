import { useRouter } from 'one'
import { useState } from 'react'
import {
  account,
  addPost,
  canCut,
  celebrate,
  type Kind,
  keepPhoto,
  posts,
  type Treatment,
} from '#services'
import { cropOf, cutOf, type Pose, type Size } from '../lib/frame'
import type { Shot } from './use-source'

type Draft = { shot: Shot; pose: Pose; frame: Size; ink: Treatment; kind: Kind; title: string }

/** Prints once: the crop is kept on the phone first, and only then does the post exist. */
export function usePrint() {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const print = async ({ shot, pose, frame, ink, kind, title }: Draft) => {
    if (busy) return
    setBusy(true)
    setFailed(false)
    const id = `post-${Date.now().toString(36)}`
    const photo = { width: shot.width, height: shot.height }
    try {
      const crop = cropOf(pose, photo, frame)
      const kept = canCut(shot.uri)
        ? await keepPhoto(shot.uri, crop, id)
        : { uri: shot.uri, width: crop.width, height: crop.height, cut: cutOf(crop, photo) }
      addPost({
        id,
        ...kept,
        kind,
        title: title.trim() || `Print No. ${posts.get().length + 1}`,
        treatment: ink,
        at: Date.now(),
        by: account.get()?.handle,
        from: shot.from,
      })
      celebrate()
      // Opened from a link there is nothing under Make: land on the gallery, where the print is first.
      if (router.canGoBack()) router.back()
      else router.replace('/')
    } catch (error) {
      // The draft stays as it is, so trying again loses nothing.
      console.warn('[make] print failed', error)
      setFailed(true)
      setBusy(false)
    }
  }

  return { print, busy, failed }
}
