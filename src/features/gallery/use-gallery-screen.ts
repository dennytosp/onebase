import { useRouter, useWindowSize } from 'one'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  account,
  bag,
  following,
  type Kind,
  kinds,
  posts,
  postWork,
  tick,
  useStored,
  works,
} from '#services'
import { ratioOf, useLit } from '#shared'
import { scrollToTop, useKeptScroll } from './hooks/use-kept-scroll'
import { columns } from './lib/masonry'

export type Choice = Kind | 'all' | 'following'

/** The chosen chip outlives the screen, as its scroll does: a pushed page unmounts it on the web. */
let lastKind: Choice = 'all'

/** Columns by the width of the window, never by the platform. */
function countFor(width: number) {
  if (width >= 1000) return 4
  if (width >= 680) return 3
  return 2
}

/** The gallery: my prints first, then every work, filtered by kind or by who I follow. */
export function useGalleryScreen() {
  const router = useRouter()
  const { width } = useWindowSize()
  const [kind, setKind] = useState<Choice>(lastKind)
  const me = useStored(account)
  const bagged = useStored(bag)
  const mine = useStored(posts)
  const follows = useStored(following)
  const lit = useLit()
  const anchor = useKeptScroll()
  const handle = me?.handle

  // A print just made must be seen: whatever the filter was, the gallery opens on All, at the top.
  const printed = useRef(mine.length)
  useEffect(() => {
    if (mine.length > printed.current) {
      lastKind = 'all'
      setKind('all')
      scrollToTop(anchor)
    }
    printed.current = mine.length
  }, [mine.length, anchor])

  const all = useMemo(
    () => [...mine.map((post) => postWork(post, handle ?? 'you')), ...works],
    [mine, handle],
  )
  const shown = useMemo(() => {
    if (kind === 'all') return all
    if (kind === 'following') return all.filter((work) => follows.includes(work.maker))
    return all.filter((work) => work.kind === kind)
  }, [all, kind, follows])
  const cols = useMemo(
    () => columns(shown, (work) => ratioOf(work.width, work.height) + 0.35, countFor(width)),
    [shown, width],
  )

  const openMaker = useCallback(
    (maker: string) => router.push(`/people/${encodeURIComponent(maker)}`),
    [router],
  )

  return {
    anchor,
    greeting: handle ? `Hi @${handle}` : 'Hi',
    openMe: () => (handle ? openMaker(handle) : router.push('/welcome')),
    make: () => router.push('/make'),
    count: bagged.length,
    chips: [...kinds, { id: 'following' as const, label: 'Following' }],
    kind,
    choose: (next: Choice) => {
      if (next === kind) return
      tick()
      lastKind = next
      setKind(next)
    },
    cols,
    empty: kind === 'following' && shown.length === 0,
    hiddenId: lit?.from ? lit.id : null,
    openMaker,
  }
}
