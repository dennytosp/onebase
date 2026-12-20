import { useValue, Values } from 'one/values'
import { useCallback, useEffect, useRef, useState } from 'react'
import { celebrate, thud, tick, useSheet, useSnap } from '#core'
import { acts, MAX_TICKETS, nights } from '../data'
import { step } from '../lib/layout'

/** How long the box office takes. */
const SALE_MS = 760

export function useEncore() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [night, setNight] = useState<string>(nights[1].id)
  const [count, setCount] = useState(2)
  const [held, setHeld] = useState<ReadonlySet<string>>(() => new Set<string>())
  const [buying, setBuying] = useState(false)
  const [ticket, setTicket] = useState(false)
  const [rated, setRated] = useState<Readonly<Record<string, number>>>({})
  /** Shakes the number when there is no ticket more, or none less. */
  const nudge = useValue(0)
  const sale = useRef<ReturnType<typeof setTimeout>>(undefined)
  const reel = useSnap({ count: acts.length, onIndexChange: setIndex })
  const changeOpen = useCallback((next: boolean) => {
    setOpen(next)
    if (next) return
    // Nobody waits at a box office they have left.
    clearTimeout(sale.current)
    setBuying(false)
    setTicket(false)
  }, [])
  /** 0 is the card, 1 the page. Dragging up or down walks between them. */
  const page = useSheet({
    open,
    onOpenChange: changeOpen,
    travel: 380,
    spring: 'heavy',
    enabled: !ticket,
  })
  const act = acts[index] ?? (acts[0] as (typeof acts)[number])
  const bought = held.has(act.id)

  useEffect(() => () => clearTimeout(sale.current), [])

  const press = useCallback(() => {
    if (!open) {
      page.settle(true)
      return
    }
    if (buying) return
    thud('light')
    if (bought) {
      setTicket(true)
      return
    }
    setBuying(true)
    sale.current = setTimeout(() => {
      celebrate()
      setBuying(false)
      setHeld((was) => new Set(was).add(act.id))
      setTicket(true)
    }, SALE_MS)
  }, [act.id, bought, buying, open, page.settle])

  const changeCount = useCallback(
    (by: number) => {
      const next = step(count, by, MAX_TICKETS)
      if (next !== count) {
        tick()
        setCount(next)
        return
      }
      thud('rigid')
      nudge.setSource(
        Values.timeline([
          { at: 0, value: 0 },
          { at: 60, value: by * 6 },
          { at: 150, value: by * -4 },
          { at: 240, value: by * 2 },
          { at: 320, value: 0 },
        ]),
      )
    },
    [count, nudge],
  )

  const stars = rated[act.id] ?? act.stars
  const rate = useCallback(
    (next: number) => {
      if (next === stars) return
      tick()
      setRated((was) => ({ ...was, [act.id]: next }))
    },
    [act.id, stars],
  )

  return {
    index,
    act,
    open,
    night,
    count,
    nudge,
    bought,
    buying,
    ticket,
    hideTicket: useCallback(() => {
      thud('soft')
      setTicket(false)
    }, []),
    rated,
    rate,
    reel,
    page,
    press,
    pickNight: (id: string) => {
      tick()
      setNight(id)
    },
    changeCount,
    close: () => page.settle(false),
  }
}

export type Encore = ReturnType<typeof useEncore>
