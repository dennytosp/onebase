/** What the receipt in the bag prints, one slip at a time. */
export type Slip = { stamp: string; lines: { label: string; value: string }[]; note: string }

export const SLIPS: Slip[] = [
  {
    stamp: 'Look.',
    lines: [
      { label: 'Fashion', value: 'In' },
      { label: 'Art', value: 'In' },
      { label: 'Objects', value: 'In' },
    ],
    note: 'Art, clothes and the hands that make them. Seen from inside your bag.',
  },
  {
    stamp: 'Keep.',
    lines: [
      { label: 'Bag a work', value: '1 tap' },
      { label: 'Stored on', value: 'This phone' },
      { label: 'Server bill', value: '0.00' },
    ],
    note: 'What moves you goes in the bag. It stays on your phone, not on our servers.',
  },
  {
    stamp: 'Meet.',
    lines: [],
    note: 'Swap works with people in the same room. Pick what you are here for.',
  },
]

export const INTERESTS = ['Fashion', 'Art', 'Objects', 'Street', 'Prints', 'Craft'] as const

/** The handle a name suggests: "Lin Tran" becomes "lin.tran". */
export function handleFrom(name: string) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '.')
    .replace(/[^a-z0-9._]/g, '')
    .slice(0, 20)
}
