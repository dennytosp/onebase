import * as UI from 'one/ui'
import { useInterpolate, useValue } from 'one/values'
import { below, Screen, space } from '#core'
import { features } from '#features'
import { FeatureCard } from './components/FeatureCard'
import { HomeHeader } from './components/HomeHeader'
import { Splash } from './components/Splash'
import { useSplash } from './hooks/useSplash'
import { CARD_GAP } from './lib/card'

const CLAMP = { left: 'clamp', right: 'clamp' } as const

export function HomeScreen() {
  const scrollY = useValue(0)
  const splash = useSplash()
  // Eased by its stops: quick at first, and settled when the mark arrives.
  const rise = useInterpolate(splash.time, [0.5, 0.65, 0.8, 1], [90, 34, 8, 0], CLAMP)
  const near = useInterpolate(splash.time, [0.5, 0.65, 0.8, 1], [0.9, 0.96, 0.99, 1], CLAMP)

  return (
    <Screen>
      <UI.Scroll scrollOffset={scrollY} style={{ flex: 1 }}>
        {/* Inside the scroller: moved as a whole, iOS would add the safe area to it once more. */}
        <div motion={{ translateY: rise, scale: near }} style={{ transformOrigin: '50% 0' }}>
          <HomeHeader count={features.length} waiting={splash.playing} />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: CARD_GAP,
              paddingInline: space.lg,
              paddingBottom: below('bottom', 32),
            }}
          >
            {features.map((feature, index) => (
              <FeatureCard key={feature.slug} feature={feature} index={index} scrollY={scrollY} />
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
