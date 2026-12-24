import { useWindowSize } from 'one'
import { useCallback, useMemo, useState } from 'react'
import { useSheet, useSnap, useSnapPan } from '#shared'
import { acts } from './data'
import { useBoxOffice } from './hooks/use-box-office'
import { useRatings } from './hooks/use-ratings'
import { encoreLayout } from './lib/layout'

/** The logic of Encore: which act is in the middle, whether its page is open, and what a tap does. */
export function useEncoreScreen() {
  const { width, height } = useWindowSize()
  const layout = useMemo(() => encoreLayout({ width, height }), [height, width])
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const act = acts[index] ?? (acts[0] as (typeof acts)[number])
  const boxOffice = useBoxOffice(act)
  const { starsOf, rate } = useRatings(act)
  const { bought, buying, count, ticket, buy, leave } = boxOffice

  const reel = useSnap({ count: acts.length, onIndexChange: setIndex })
  const swipe = useSnapPan(reel, { step: layout.step, enabled: !open })
  const changeOpen = useCallback(
    (next: boolean) => {
      setOpen(next)
      if (!next) leave()
    },
    [leave],
  )
  /** 0 is the card, 1 the page. Dragging up or down walks between them. */
  const page = useSheet({
    open,
    onOpenChange: changeOpen,
    travel: 380,
    spring: 'heavy',
    enabled: !ticket,
  })
  const press = useCallback(() => {
    if (open) buy()
    else page.settle(true)
  }, [buy, open, page.settle])

  const price = open && !bought ? act.price * count : null
  const label = !open ? 'Get tickets' : bought ? 'See you there' : `Buy for $${price}`
  const cards = acts.map((item, at) => {
    const active = at === index
    const own = active ? { label, price } : { label: 'Get tickets', price: null }
    return { act: item, index: at, active, stars: starsOf(item), ...own }
  })

  return {
    layout,
    act,
    cards,
    open,
    buying,
    bought,
    boxOffice,
    position: reel.position,
    progress: page.progress,
    /** What a finger holds: up and down the page, sideways the row of cards. */
    drag: page.drag,
    swipe,
    press,
    rate,
    close: () => page.settle(false),
  }
}
