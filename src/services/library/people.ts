import { works } from './works'

export type Person = { handle: string; name: string; city: string; craft: string; works: string[] }

const known: Record<string, Omit<Person, 'handle' | 'works'>> = {}

const names = [
  'Mira Okafor',
  'Teo Lindqvist',
  'Ana Duarte',
  'Kenji Mori',
  'Lou Bernard',
  'Sade Ilori',
]
const cities = ['Lisbon', 'Osaka', 'Lagos', 'Marseille', 'Saigon', 'Oslo']
/** What someone does follows what they made, so a profile never contradicts its pictures. */
const crafts: Record<string, string[]> = {
  fashion: ['Tailoring', 'Street style', 'Knitwear', 'Styling'],
  art: ['Gallery photo', 'Curating', 'Museum walks'],
  object: ['Ceramics', 'Weaving', 'Clay'],
}

function craftOf(handle: string, index: number) {
  const kind = works.find((work) => work.maker === handle)?.kind ?? 'art'
  const list = crafts[kind] ?? []
  return list[index % Math.max(list.length, 1)] ?? ''
}

/** Everyone who made a work in the library, with what they made. Names are invented. */
export const people: Person[] = [...new Set(works.map((work) => work.maker))].map(
  (handle, index) => ({
    handle,
    name: known[handle]?.name ?? names[index % names.length] ?? handle,
    city: cities[index % cities.length] ?? '',
    craft: craftOf(handle, index),
    works: works.filter((work) => work.maker === handle).map((work) => work.id),
  }),
)

const byHandle = new Map(people.map((person) => [person.handle, person]))

export function personOf(handle: string) {
  return byHandle.get(handle)
}
