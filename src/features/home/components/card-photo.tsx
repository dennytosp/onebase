import type { Value } from 'one/values'
import type { Feature } from '#catalog'
import { Photo } from '#shared'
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
