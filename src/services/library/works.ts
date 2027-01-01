import { account } from '../store/account'
import { type Cut, type Post, posts, type Treatment } from '../store/posts'
import manifest from './works.json'

export type Kind = 'fashion' | 'art' | 'object'

export type Work = {
  id: string
  title: string
  maker: string
  kind: Kind
  /** The dominant color: the tile's ground while the photo loads, and the light of its page. */
  color: string
  width: number
  height: number
  src: string
  small: string
  photographer: string
  url: string
  license: string
  /** A post printed by this person: the ink it was printed in. Library works have none. */
  treatment?: Treatment
  cut?: Cut
}

type Entry = {
  id: string
  file: string
  small: string
  w: number
  h: number
  kind: string
  title: string
  maker: string
  color: string
  photographer: string
  url: string
  license: string
}

const base = '/art/kraft/'

/** Every work in the library, in the order the gallery shows them. Paper textures are not works. */
export const works: Work[] = (manifest as Entry[])
  .filter((entry) => entry.kind !== 'paper')
  .map((entry) => ({
    id: entry.id,
    title: entry.title,
    maker: entry.maker.replace(/^@/, ''),
    kind: entry.kind as Kind,
    color: entry.color,
    width: entry.w,
    height: entry.h,
    src: base + entry.file,
    small: base + entry.small,
    photographer: entry.photographer,
    url: entry.url,
    license: entry.license,
  }))

const byId = new Map(works.map((work) => [work.id, work]))

/** A post shown as a work: the same tile, page and bag as anything in the library. */
export function postWork(post: Post, signedIn = account.get()?.handle ?? 'you'): Work {
  const handle = post.by ?? signedIn
  const source = post.from ? byId.get(post.from) : undefined
  return {
    id: post.id,
    title: post.title,
    maker: handle,
    kind: post.kind,
    color: '#c9a37b',
    width: post.width,
    height: post.height,
    src: post.uri,
    small: post.uri,
    photographer: source ? `${source.photographer} · reprint by @${handle}` : 'You',
    url: source?.url ?? '',
    license: source ? source.license : 'Yours',
    treatment: post.treatment,
    cut: post.cut,
  }
}

export function workOf(id: string) {
  const known = byId.get(id)
  if (known) return known
  const post = posts.get().find((entry) => entry.id === id)
  return post ? postWork(post) : undefined
}

/** The kraft paper photographs, for the walls of the bag. */
export const papers = (manifest as Entry[])
  .filter((entry) => entry.kind === 'paper')
  .map((entry) => base + entry.file)

export const kinds: { id: Kind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'art', label: 'Art' },
  { id: 'object', label: 'Objects' },
]
