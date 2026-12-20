import type { Value } from 'one/values'
import { Photo, palette, space, type } from '#core'
import type { Feature } from '#features'
import { CARD_HEIGHT, PARALLAX } from '../lib/card'

type CardPhotoProps = {
  feature: Feature
  /** How far the picture has drifted. A number once the card is on its way. */
  drift: Value<number> | number
}

/** The picture of a card. It is drawn on the home screen, and once more on the page it becomes. */
export function CardPhoto({ feature, drift }: CardPhotoProps) {
  const still = typeof drift === 'number'
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <Photo
        src={feature.cover}
        motion={still ? undefined : { translateY: drift }}
        style={{
          position: 'absolute',
          left: 0,
          top: still ? drift - PARALLAX : -PARALLAX,
          height: CARD_HEIGHT + PARALLAX * 2,
        }}
      />
    </div>
  )
}

/** The words of a card and the shade behind them. They belong at its lower edge. */
export function CardWords({ feature, index }: { feature: Feature; index: number }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: space.md,
        padding: space.xl,
        paddingTop: 72,
        backgroundImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.78))',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
        <span style={{ ...type.title, color: palette.white }}>{feature.title}</span>
        <span style={{ ...type.caption, color: palette.mist }}>{feature.moves.join(' / ')}</span>
      </div>
      <span style={{ ...type.heading, color: feature.accent }}>
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  )
}
