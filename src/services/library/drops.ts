import { type Kind, works } from './works'

export type Drop = {
  id: string
  title: string
  place: string
  kind: Kind
  /** When it opens, as a time stamp. */
  opens: number
  about: string
  cover?: string
}

const day = 86_400_000
const today = new Date()
const midnight = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())

const list = [
  {
    id: 'soft-armour',
    title: 'Soft Armour',
    place: 'Warehouse 9, Lisbon',
    kind: 'fashion',
    inDays: 1,
    about:
      'Twelve padded coats cut from one roll of waxed canvas. Forty pieces, then the pattern is burned.',
  },
  {
    id: 'slow-glaze',
    title: 'Slow Glaze',
    place: 'Kiln Yard, Osaka',
    kind: 'object',
    inDays: 3,
    about: 'Bowls fired for three days in a wood kiln. Every rim is different; none are seconds.',
  },
  {
    id: 'night-room',
    title: 'Night Room',
    place: 'Gallery Sud, Marseille',
    kind: 'art',
    inDays: 6,
    about: 'Large paintings hung in the dark, lit one at a time by the people walking through.',
  },
  {
    id: 'mended',
    title: 'Mended',
    place: 'Open studio, Saigon',
    kind: 'fashion',
    inDays: 11,
    about: 'Workwear repaired in public, stitch by stitch, then sold by weight.',
  },
] as const

/** Shows and releases coming up, each covered by the first work of its kind. Invented. */
export const drops: Drop[] = list.map((plan, index) => {
  const ofKind = works.filter((work) => work.kind === plan.kind)
  return {
    id: plan.id,
    title: plan.title,
    place: plan.place,
    kind: plan.kind,
    about: plan.about,
    opens: midnight + plan.inDays * day,
    cover: (ofKind[index % Math.max(ofKind.length, 1)] ?? works[index])?.id,
  }
})

/** "1 day left.", "3 days left.", or "Open now." */
export function countdown(opens: number, now = Date.now()) {
  const days = Math.ceil((opens - now) / day)
  if (days <= 0) return { number: '0', words: 'open now.' }
  return { number: `${days}`, words: days === 1 ? 'day left.' : 'days left.' }
}
