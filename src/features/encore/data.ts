export type Act = {
  id: string
  name: string
  tour: readonly [string, string]
  font: string
  italic?: boolean
  size: number
  tint: string
  tags: readonly string[]
  stars: number
  price: number
  about: string
}

export const acts: readonly Act[] = [
  {
    id: 'kai',
    name: 'Kai Soren',
    tour: ['RED', 'SHIFT'],
    font: 'DIN Condensed',
    size: 76,
    tint: '#1d4f4f',
    tags: ['Techno', 'Live set', '18+'],
    stars: 5,
    price: 38,
    about: 'Two hours without a break, one red light and a bass you feel in your teeth.',
  },
  {
    id: 'mira',
    name: 'Mira Vale',
    tour: ['Glass', 'Season'],
    font: 'Georgia',
    italic: true,
    size: 62,
    tint: '#8f86cf',
    tags: ['Dream pop', 'Seated', 'Strings'],
    stars: 4,
    price: 44,
    about: 'The new record from start to finish, with a string quartet behind a wall of ice.',
  },
  {
    id: 'reed',
    name: 'The Late Reed',
    tour: ['AFTER', 'HOURS'],
    font: 'Futura',
    size: 58,
    tint: '#5c1230',
    tags: ['Jazz', 'Small room', 'Bar'],
    stars: 5,
    price: 29,
    about: 'Doors open when the other clubs close. He plays until the last table has left.',
  },
  {
    id: 'otto',
    name: 'Otto Reef',
    tour: ['HEAT', 'MAP'],
    font: 'Avenir Next Condensed',
    size: 78,
    tint: '#8f0f72',
    tags: ['Disco', 'Standing', 'Loud'],
    stars: 4,
    price: 34,
    about: 'A floor that changes color where people dance the hardest. Wear shoes you trust.',
  },
  {
    id: 'wren',
    name: 'Wren Calloway',
    tour: ['Copper', 'Tide'],
    font: 'Georgia',
    italic: true,
    size: 60,
    tint: '#0f7d84',
    tags: ['Folk', 'Choir', 'Outdoor'],
    stars: 5,
    price: 31,
    about: 'Forty voices on a beach at low tide. The set ends when the water reaches the stage.',
  },
]

export const nights = [
  { id: 'fri', day: 'Fri', date: 16 },
  { id: 'sat', day: 'Sat', date: 17 },
  { id: 'sun', day: 'Sun', date: 18 },
] as const

export const MAX_TICKETS = 6

export const photo = (act: Act) => `/art/encore/${act.id}.webp`
