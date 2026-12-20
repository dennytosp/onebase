import { Stack, useWindowSize } from 'one'
import { useMemo } from 'react'
import { BackButton, below, Screen, useSnapPan } from '#core'
import { ActCard } from './components/ActCard'
import { ActPage } from './components/ActPage'
import { Backdrop } from './components/Backdrop'
import { Ticket } from './components/Ticket'
import { TourTitle } from './components/TourTitle'
import { acts } from './data'
import { useEncore } from './hooks/useEncore'
import { encoreLayout } from './lib/layout'
import { colors } from './theme'

const fill = { position: 'absolute', inset: 0 } satisfies One.CSSProperties
const GLASS = 'rgba(8, 8, 10, 0.5)'

export function EncoreScreen() {
  const { width, height } = useWindowSize()
  const layout = useMemo(() => encoreLayout({ width, height }), [height, width])
  const encore = useEncore()
  const { reel, page, index, act, open, count, bought } = encore
  const swipe = useSnapPan(reel, { step: layout.step, enabled: !open })
  const price = open && !bought ? act.price * count : null
  const label = !open ? 'Get tickets' : bought ? 'See you there' : `Buy for $${price}`

  return (
    <Screen hero={layout.arrival} background={colors.page}>
      {/* The page is pulled down to its card, so that must not dismiss the screen. */}
      <Stack.Screen options={{ gestureEnabled: false }} />
      <div ref={page.drag} style={fill}>
        <div ref={swipe} style={{ ...fill, touchAction: 'none' }}>
          <Backdrop position={reel.position} layout={layout} />
          <TourTitle position={reel.position} page={page.progress} />
          {/* All of them, from the start: mounting a card after a flick costs a frame in mid-air. */}
          {acts.map((item, at) => (
            <ActCard
              key={item.id}
              act={item}
              index={at}
              position={reel.position}
              page={page.progress}
              layout={layout}
              active={at === index}
              open={open}
              label={at === index ? label : 'Get tickets'}
              price={at === index ? price : null}
              buying={encore.buying}
              bought={bought}
              stars={encore.rated[item.id] ?? item.stars}
              onRate={encore.rate}
              onPress={encore.press}
            />
          ))}
          <div style={{ ...fill, zIndex: 3, pointerEvents: 'none' }}>
            <ActPage encore={encore} layout={layout} />
          </div>
        </div>
      </div>
      <Ticket encore={encore} layout={layout} />
      <div style={{ position: 'absolute', left: 16, top: below('top', 4), zIndex: 4 }}>
        <BackButton
          icon="grid"
          background={GLASS}
          inside={open ? { icon: 'down', label: 'Back to the cards', onPress: encore.close } : null}
        />
      </div>
    </Screen>
  )
}
