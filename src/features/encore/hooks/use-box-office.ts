import { useValue, Values } from 'one/values'
import { useCallback, useEffect, useRef, useState } from 'react'
import { celebrate, thud, tick } from '#services'
import { type Act, MAX_TICKETS, nights } from '../data'
import { step } from '../lib/layout'

/** How long the box office takes. */
const SALE_MS = 760

/** Choosing a night and a number, buying, and the ticket that comes out. */
export function useBoxOffice(act: Act) {
  const [night, setNight] = useState<string>(nights[1].id)
  const [count, setCount] = useState(2)
  const [held, setHeld] = useState<ReadonlySet<string>>(() => new Set<string>())
  const [buying, setBuying] = useState(false)
  const [ticket, setTicket] = useState(false)
  /** Shakes the number when there is no ticket more, or none less. */
  const nudge = useValue(0)
  const sale = useRef<ReturnType<typeof setTimeout>>(undefined)
  const bought = held.has(act.id)

  useEffect(() => () => clearTimeout(sale.current), [])

  const buy = useCallback(() => {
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
  }, [act.id, bought, buying])

  /** Nobody waits at a box office they have left. */
  const leave = useCallback(() => {
    clearTimeout(sale.current)
    setBuying(false)
    setTicket(false)
  }, [])

  const hideTicket = useCallback(() => {
    thud('soft')
    setTicket(false)
  }, [])

  const pickNight = useCallback((id: string) => {
    tick()
    setNight(id)
  }, [])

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

  return {
    night,
    count,
    nudge,
    bought,
    buying,
    ticket,
    buy,
    leave,
    hideTicket,
    pickNight,
    changeCount,
  }
}

export type BoxOffice = ReturnType<typeof useBoxOffice>
