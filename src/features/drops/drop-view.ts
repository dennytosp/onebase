import { countdown, type Drop, type Work, workOf } from '#services'
import { dayOf } from './lib/day-of'

export type DropView = {
  drop: Drop
  work: Work | undefined
  /** "3", stamped huge. */
  number: string
  /** "DAYS LEFT.", stamped under it. */
  words: string
  /** "SAT 02.01". */
  day: string
  reminded: boolean
}

export function viewOf(drop: Drop, reminded: boolean, now: number): DropView {
  const left = countdown(drop.opens, now)
  const live = left.number === '0'
  return {
    drop,
    work: drop.cover ? workOf(drop.cover) : undefined,
    number: live ? 'Open' : left.number,
    words: live ? 'now.' : left.words,
    day: dayOf(drop.opens),
    reminded,
  }
}
