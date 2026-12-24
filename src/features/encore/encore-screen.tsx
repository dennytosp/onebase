import { Stack } from 'one'
import { BackButton, below, Screen } from '#shared'
import { ActCard } from './components/act-card'
import { ActPage } from './components/act-page'
import { Backdrop } from './components/backdrop'
import { Ticket } from './components/ticket'
import { TourTitle } from './components/tour-title'
import { colors } from './theme'
import { useEncoreScreen } from './use-encore-screen'

const fill = { position: 'absolute', inset: 0 } satisfies One.CSSProperties
const GLASS = 'rgba(8, 8, 10, 0.5)'

export function EncoreScreen() {
  const encore = useEncoreScreen()
  const { layout, act, open, boxOffice, position, progress } = encore

  return (
    <Screen hero={layout.arrival} background={colors.page}>
      {/* The page is pulled down to its card, so that must not dismiss the screen. */}
      <Stack.Screen options={{ gestureEnabled: false }} />
      <div ref={encore.drag} style={fill}>
        <div ref={encore.swipe} style={{ ...fill, touchAction: 'none' }}>
          <Backdrop position={position} layout={layout} />
          <TourTitle position={position} page={progress} />
          {/* All of them, from the start: mounting a card after a flick costs a frame in mid-air. */}
          {encore.cards.map((card) => (
            <ActCard
              key={card.act.id}
              {...card}
              position={position}
              page={progress}
              layout={layout}
              open={open}
              buying={encore.buying}
              bought={encore.bought}
              onRate={encore.rate}
              onPress={encore.press}
            />
          ))}
          <div style={{ ...fill, zIndex: 3, pointerEvents: 'none' }}>
            <ActPage act={act} boxOffice={boxOffice} open={open} page={progress} layout={layout} />
          </div>
        </div>
      </div>
      <Ticket act={act} boxOffice={boxOffice} layout={layout} />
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
