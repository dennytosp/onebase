import { useReducedMotion, useRouter } from 'one'
import { useState } from 'react'
import { account, bag, reminders, signOut, tick, useStored, type Work, workOf } from '#services'
import { hideCover, openWork, rectOf, shutCover, useLit } from '#shared'

function dateOf(at: number) {
  const day = new Date(at || Date.now())
  const two = (n: number) => String(n).padStart(2, '0')
  return `${two(day.getDate())}.${two(day.getMonth() + 1)}.${day.getFullYear()}`
}

/** The bag: who you are, what you kept, and the way out, which shuts the bag again. */
export function useBagScreen() {
  const me = useStored(account)
  const ids = useStored(bag)
  const set = useStored(reminders)
  const reduced = useReducedMotion()
  const router = useRouter()
  const [leaving, setLeaving] = useState(false)
  const lit = useLit()
  const kept = ids.map(workOf).filter((work): work is Work => Boolean(work))

  const leave = async () => {
    if (leaving) return
    setLeaving(true)
    tick()
    if (!reduced) await shutCover()
    signOut()
    await router.replace('/welcome' as never)
    // The welcome opens on the same shut bag the cover shows, so the cover can simply lift.
    hideCover()
  }

  return {
    name: me?.name ?? '',
    handle: me?.handle ?? '',
    interests: me?.interests ?? [],
    since: dateOf(me?.since ?? 0),
    kept,
    reminders: set.length,
    hiddenId: lit?.from ? lit.id : null,
    open: (id: string, element: Element | null) => openWork(id, rectOf(element), reduced),
    gallery: () => router.navigate('/' as never),
    leave,
    leaving,
  }
}
