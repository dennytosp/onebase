import { useParams, useRouter, useWindowSize } from 'one'
import { useMemo } from 'react'
import {
  account,
  bag,
  following,
  personOf,
  posts,
  postWork,
  thud,
  tick,
  toggleFollow,
  useStored,
  type Work,
  workOf,
} from '#services'
import { ratioOf, useLit } from '#shared'
import { columns } from './lib/masonry'
import { followersOf, grouped, memberOf } from './lib/numbers'

function countFor(width: number) {
  if (width >= 1000) return 4
  if (width >= 680) return 3
  return 2
}

/** A maker's page, or mine when the handle is my own: who, how many, and what they made. */
export function usePersonScreen() {
  const router = useRouter()
  const params = useParams<{ handle: string }>()
  const handle = typeof params.handle === 'string' ? decodeURIComponent(params.handle) : ''
  const { width } = useWindowSize()
  const me = useStored(account)
  const mine = useStored(posts)
  const follows = useStored(following)
  const bagged = useStored(bag)
  const lit = useLit()

  const self = me !== null && me.handle === handle
  const person = personOf(handle)

  const list = useMemo<Work[]>(() => {
    if (self)
      return mine.filter((post) => (post.by ?? handle) === handle).map((post) => postWork(post))
    return (person?.works ?? []).flatMap((id) => {
      const work = workOf(id)
      return work ? [work] : []
    })
  }, [self, mine, handle, person])
  const cols = useMemo(
    () => columns(list, (work) => ratioOf(work.width, work.height) + 0.2, countFor(width)),
    [list, width],
  )

  const followed = follows.includes(handle)
  const mineBagged = list.filter((work) => bagged.includes(work.id)).length

  const counts = self
    ? [
        { label: 'Prints', value: grouped(list.length) },
        { label: 'Following', value: grouped(follows.length) },
        { label: 'In my bag', value: grouped(bagged.length) },
      ]
    : [
        { label: 'Works', value: grouped(list.length) },
        { label: 'Followers', value: grouped(followersOf(handle) + (followed ? 1 : 0)) },
        { label: 'Bagged by you', value: grouped(mineBagged) },
      ]

  return {
    found: self || person !== undefined,
    self,
    handle,
    name: self ? (me?.name ?? handle) : (person?.name ?? handle),
    line: self
      ? 'Prints from this phone'
      : [person?.craft, person?.city].filter(Boolean).join(' · '),
    member: memberOf(handle),
    counts,
    followed,
    cols,
    empty: self && list.length === 0 ? 'Nothing printed yet — tap Make in the Gallery.' : null,
    worksTitle: self ? 'My prints' : 'Their works',
    hiddenId: lit?.from ? lit.id : null,
    follow: () => {
      if (toggleFollow(handle)) thud('medium')
      else tick()
    },
    message: () => router.push(`/chat/${encodeURIComponent(handle)}`),
    back: () => (router.canGoBack() ? router.back() : router.replace('/')),
  }
}
