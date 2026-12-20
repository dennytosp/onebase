import { useWindowSize } from 'one'
import { useInterpolate } from 'one/values'
import { type ReactNode, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { springTo } from '../motion/springs'
import { arrival, cover, type Departure, departed } from './departure'
import { arrivalEnds, type Box, coverBox, type Placement } from './geometry'

const CLAMP = { left: 'clamp', right: 'clamp' } as const

type ArrivalProps = {
  children: ReactNode
  background: string
  /** The frame in which the page shows the picture of its card. All of the screen if omitted. */
  hero?: Box
}

/** Opens a page out of the card that was tapped. Opened by a link, it is simply there. */
export function Arrival({ children, background, hero }: ArrivalProps) {
  // Read once: what was tapped does not change while its page is open.
  const [departure] = useState(departed)
  if (!departure) return <Page background={background}>{children}</Page>
  return (
    <Growing departure={departure} background={background} hero={hero}>
      {children}
    </Growing>
  )
}

function Growing({
  departure,
  background,
  hero,
  children,
}: ArrivalProps & { departure: Departure }) {
  const { width, height } = useWindowSize()
  const ends = useMemo(() => {
    const screen = { width, height }
    const frame = hero ?? { x: 0, y: 0, width, height }
    const { card, picture, ratio } = departure
    return arrivalEnds({ card, picture, hero: coverBox(frame, ratio), screen })
  }, [departure, height, hero, width])

  useLayoutEffect(cover, [])
  // Mounting a page takes a few frames. Started at once, the way would be half over by then.
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => arrival.setSource(springTo(1, 'arrive')))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const { card, page } = ends.frame
  const x = useInterpolate(arrival, [0, 1], [card.x, page.x])
  const y = useInterpolate(arrival, [0, 1], [card.y, page.y])
  const wide = useInterpolate(arrival, [0, 1], [card.width, page.width])
  const tall = useInterpolate(arrival, [0, 1], [card.height, page.height])
  const round = useInterpolate(arrival, [0, 0.7, 1], [departure.radius, 48, 0], CLAMP)
  const photo = useInterpolate(arrival, [0.1, 0.5], [1, 0], CLAMP)
  const words = useInterpolate(arrival, [0, 0.22], [1, 0], CLAMP)
  const dim = useInterpolate(arrival, [0, 1], [0, 0.6], CLAMP)

  return (
    <>
      <div
        aria-hidden="true"
        motion={{ opacity: dim }}
        style={{ position: 'absolute', inset: 0, backgroundColor: '#000000' }}
      />
      <div
        motion={{ translateX: x, translateY: y, width: wide, height: tall, borderRadius: round }}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'hidden',
          backgroundColor: background,
        }}
      >
        <div motion={usePlacement(ends.page)} style={{ ...corner, width, height }}>
          <Page background={background}>{children}</Page>
        </div>
        <div
          aria-hidden="true"
          motion={{ ...usePlacement(ends.face), opacity: photo }}
          style={{ ...corner, width: card.width, height: card.height, pointerEvents: 'none' }}
        >
          {departure.photo}
        </div>
        {/* Tied to the lower edge, so their shade never ends in the middle of the picture. */}
        <div
          aria-hidden="true"
          motion={{ opacity: words }}
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            width: card.width,
            pointerEvents: 'none',
          }}
        >
          {departure.words}
        </div>
      </div>
    </>
  )
}

function usePlacement({ card, page }: { card: Placement; page: Placement }) {
  return {
    translateX: useInterpolate(arrival, [0, 1], [card.x, page.x]),
    translateY: useInterpolate(arrival, [0, 1], [card.y, page.y]),
    scale: useInterpolate(arrival, [0, 1], [card.scale, page.scale]),
  }
}

function Page({ background, children }: { background: string; children: ReactNode }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: background,
      }}
    >
      {children}
    </div>
  )
}

const corner = {
  position: 'absolute',
  left: 0,
  top: 0,
  transformOrigin: '0 0',
} satisfies One.CSSProperties
