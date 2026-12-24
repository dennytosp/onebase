import { useRouter } from 'one'
import { useInterpolate, useValue, type Value } from 'one/values'
import { memo, useRef } from 'react'
import type { Feature } from '#catalog'
import { CLAMP, coverBox, depart, Pressable, palette, radius } from '#shared'
import { CARD_HEIGHT, PARALLAX } from '../lib/card'
import { CardPhoto } from './card-photo'
import { CardWords } from './card-words'

type FeatureCardProps = {
  feature: Feature
  index: number
  /** Where it begins in the list, for the drift of its picture. */
  top: number
  scrollY: Value<number>
}

export const FeatureCard = memo(function FeatureCard(props: FeatureCardProps) {
  const { feature, index, top, scrollY } = props
  const { slug, title, ratio } = feature
  const router = useRouter()
  const frame = useRef<HTMLDivElement>(null)
  const shown = useValue(1)
  const drift = useInterpolate(scrollY, [top - 700, top + 500], [-PARALLAX, PARALLAX], CLAMP)

  const open = () => {
    const box = frame.current?.getBoundingClientRect()
    if (!box) return
    const moved = drift.get()
    const { x, y, width, height } = box
    const photo = { x, y: y - PARALLAX + moved, width, height: height + PARALLAX * 2 }
    depart({
      id: slug,
      card: { x, y, width, height },
      radius: radius.xl,
      ratio,
      picture: coverBox(photo, ratio),
      photo: <CardPhoto feature={feature} drift={moved} />,
      words: <CardWords feature={feature} index={index} />,
      shown,
    })
    router.push(`/${slug}` as '/')
  }

  return (
    <div ref={frame} motion={{ opacity: shown }} style={{ height: CARD_HEIGHT }}>
      <Pressable
        label={`Open ${title}`}
        testId={`open-${slug}`}
        onPress={open}
        style={{
          display: 'block',
          position: 'relative',
          width: '100%',
          height: CARD_HEIGHT,
          borderRadius: radius.xl,
          overflow: 'hidden',
          backgroundColor: palette.slate,
        }}
      >
        <CardPhoto feature={feature} drift={drift} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <CardWords feature={feature} index={index} />
        </div>
      </Pressable>
    </div>
  )
})
