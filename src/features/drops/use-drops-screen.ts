import { useMemo, useRef, useState } from 'react'
import { drops, reminders, tick, toggleReminder, useStored } from '#services'
import { viewOf } from './drop-view'

export function useDropsScreen() {
  const ids = useStored(reminders)
  const now = useRef(Date.now()).current
  const [open, setOpen] = useState(false)
  // Kept after the sheet closes, so its content stays put while it slides away.
  const [shownId, setShownId] = useState<string | null>(null)

  const cards = useMemo(
    () => drops.map((drop) => viewOf(drop, ids.includes(drop.id), now)),
    [ids, now],
  )
  const set = cards.filter((card) => card.reminded).length

  return {
    title: 'Drops',
    aside: `${set} set`,
    cards,
    sheet: {
      open,
      card: cards.find((card) => card.drop.id === shownId),
      onOpenChange: setOpen,
    },
    onOpen: (id: string) => {
      setShownId(id)
      setOpen(true)
    },
    onRemind: (id: string) => {
      toggleReminder(id)
      tick()
    },
  }
}
