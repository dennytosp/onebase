import * as UI from 'one/ui'
import { below, Screen, space } from '#core'
import { features } from '#features'
import { FeatureCard } from './components/FeatureCard'
import { HomeHeader } from './components/HomeHeader'
import { Splash } from './components/Splash'
import { CARD_GAP } from './lib/card'
import { useHomeScreen } from './useHomeScreen'

export function HomeScreen() {
  const { grid, scrollY, splash, entrance } = useHomeScreen()

  return (
    <Screen>
      <UI.Scroll scrollOffset={scrollY} style={{ flex: 1 }}>
        {/* Inside the scroller: moved as a whole, iOS would add the safe area to it once more. */}
        <div motion={entrance} style={{ transformOrigin: '50% 0' }}>
          <HomeHeader count={features.length} waiting={splash.playing} />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${grid.columns}, minmax(0, 1fr))`,
              gap: CARD_GAP,
              paddingInline: space.lg,
              paddingBottom: below('bottom', 32),
            }}
          >
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.slug}
                feature={feature}
                index={index}
                top={grid.top(index)}
                scrollY={scrollY}
              />
            ))}
          </div>
        </div>
      </UI.Scroll>
      {splash.playing ? (
        <Splash time={splash.time} onDrawn={splash.start} onSkip={splash.skip} />
      ) : null}
    </Screen>
  )
}
