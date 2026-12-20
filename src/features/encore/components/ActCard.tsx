import { useInterpolate, type Value, Values } from 'one/values'
import { useMemo } from 'react'
import { coverFit, Photo, Pressable, useOffset, useUncrop } from '#core'
import { type Act, photo } from '../data'
import type { EncoreLayout } from '../lib/layout'
import { colors } from '../theme'
import { ActWords } from './ActWords'
import { PillButton } from './PillButton'

type ActCardProps = {
  act: Act
  index: number
  position: Value<number>
  page: Value<number>
  layout: EncoreLayout
  active: boolean
  open: boolean
  label: string
  price: number | null
  buying: boolean
  bought: boolean
  stars: number
  onRate: (stars: number) => void
  onPress: () => void
}

const CLAMP = { left: 'clamp', right: 'clamp' } as const

/** A white card. The one in the middle can be dragged up until it is the whole page. */
export function ActCard(props: ActCardProps) {
  const { act, index, position, page, layout, active, open, label, bought, onPress } = props
  const { price, buying, stars, onRate } = props
  const offset = useOffset(position, index)
  const own = useInterpolate(page, [0, 1], [0, active ? 1 : 0])
  const translateX = useInterpolate(offset, [-1, 1], [-layout.step, layout.step])
  const translateY = useMemo(
    () =>
      Values.add(
        Values.multiply(Values.abs(offset), layout.hang),
        Values.multiply(page, active ? 0 : 260),
      ),
    [active, layout.hang, offset, page],
  )
  const opacity = useInterpolate(offset, [-1, 0, 1], [0.8, 1, 0.8], CLAMP)

  return (
    <div
      motion={{ translateX, translateY, opacity }}
      style={{ position: 'absolute', inset: 0, zIndex: active ? 2 : 1, pointerEvents: 'none' }}
    >
      <Sheet own={own} layout={layout} />
      <Cover act={act} own={own} layout={layout} />
      <ActWords
        act={act}
        own={own}
        layout={layout}
        stars={stars}
        live={active && open}
        onRate={onRate}
      />
      {active && !open ? (
        <Pressable
          label={`Open ${act.name}`}
          testId={`act-${act.id}`}
          onPress={onPress}
          style={{
            position: 'absolute',
            left: layout.left,
            top: layout.top,
            ...layout.card,
            pointerEvents: 'auto',
          }}
        >
          {null}
        </Pressable>
      ) : null}
      <PillButton
        own={own}
        layout={layout}
        label={label}
        price={price}
        busy={active && buying}
        done={bought && open}
        active={active}
        onPress={onPress}
      />
    </div>
  )
}

type PartProps = { own: Value<number>; layout: EncoreLayout }

/** The paper. It is as large as the screen and only looks like a card while it is small. */
function Sheet({ own, layout }: PartProps) {
  const { width, height, card, top } = layout
  const scaleX = useInterpolate(own, [0, 1], [card.width / width, 1])
  const scaleY = useInterpolate(own, [0, 1], [card.height / height, 1])
  const translateY = useInterpolate(own, [0, 1], [top + card.height / 2 - height / 2, 0])
  const borderRadius = useInterpolate(own, [0, 0.9, 1], [60, 48, 40], CLAMP)
  return (
    <div
      motion={{ translateY, scaleX, scaleY, borderRadius }}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width,
        height,
        backgroundColor: colors.paper,
      }}
    />
  )
}

function Cover({ act, own, layout }: PartProps & { act: Act }) {
  const { small, large } = layout
  const fit = useMemo(() => coverFit(large, small), [large, small])
  const scale = useInterpolate(own, [0, 1], [fit.cover, 1])
  const { box, picture } = useUncrop(scale, own, fit)
  const translateX = useInterpolate(own, [0, 1], [small.x, large.x])
  const translateY = useInterpolate(own, [0, 1], [small.y, large.y])
  const borderRadius = useInterpolate(own, [0, 1], [30 / fit.cover, 40], CLAMP)
  return (
    <div
      motion={{ translateX, translateY, ...box, borderRadius }}
      style={{
        position: 'absolute',
        left: -large.width / 2,
        top: -large.height / 2,
        width: large.width,
        height: large.height,
        overflow: 'hidden',
        backgroundColor: act.tint,
      }}
    >
      <div motion={picture} style={{ width: '100%', height: '100%' }}>
        <Photo src={photo(act)} tint={act.tint} />
      </div>
    </div>
  )
}
