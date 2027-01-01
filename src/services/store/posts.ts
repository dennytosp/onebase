import type { Kind } from '../library/works'
import { stored } from './stored'

/** How a post is printed: the photograph as it is, or through one of the till's inks. */
export type Treatment = 'original' | 'riso' | 'ink' | 'kraft'

/** The part of the source a print keeps, as fractions of its width and height. */
export type Cut = { x: number; y: number; w: number; h: number }

export type Post = {
  id: string
  uri: string
  width: number
  height: number
  kind: Kind
  title: string
  treatment: Treatment
  at: number
  /** The handle that printed it, so signing in as someone else never claims it. */
  by?: string
  /** A reprint keeps the work it was printed from, and so its maker and photographer. */
  from?: string
  /** Set when the picture could not be cut into a file: the source is shown through this window. */
  cut?: Cut
}

/** What this person printed with the camera, newest first. Lives on this phone only. */
export const posts = stored<Post[]>('kraft.posts', [])

export function addPost(post: Post) {
  posts.set((now) => [post, ...now])
}

export function removePost(id: string) {
  posts.set((now) => now.filter((post) => post.id !== id))
}

/** The makers this person follows. */
export const following = stored<string[]>('kraft.following', [])

export function toggleFollow(handle: string) {
  let on = false
  following.set((now) => {
    on = !now.includes(handle)
    return on ? [...now, handle] : now.filter((other) => other !== handle)
  })
  return on
}
