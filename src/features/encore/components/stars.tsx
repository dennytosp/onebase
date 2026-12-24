import { Gestures, useGesture } from 'one/gestures'
import { Icon, Pressable, useToggleValue } from '#shared'
import { starAt } from '../lib/ticket'
import { colors } from '../theme'

const SIZE = 13
const PITCH = SIZE + 3
/** A finger is wider than these stars, so the row can be held well above and below. */
const REACH = 14

type StarsProps = { name: string; value: number; live: boolean; onRate: (stars: number) => void }

/** Five stars. On the open page a finger can slide over them, and each one pops as it fills. */
export function Stars({ name, value, live, onRate }: StarsProps) {
  const slide = useGesture(
    Gestures.pan({
      enabled: live,
      minDist: 3,
      onStart: ({ x }) => onRate(starAt(x, PITCH)),
      onChange: ({ x }) => onRate(starAt(x, PITCH)),
    }),
  )
  return (
    <div
      ref={slide}
      role="img"
      aria-label={`${value} of 5 stars`}
      data-testid={live ? 'stars' : undefined}
      style={{
        display: 'flex',
        marginTop: 10 - REACH,
        padding: `${REACH}px 0`,
        touchAction: 'none',
        pointerEvents: live ? 'auto' : 'none',
      }}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Pressable
          key={star}
          label={`Give ${name} ${star} of 5`}
          testId={live ? `star-${star}` : undefined}
          onPress={() => onRate(star)}
          style={{ width: PITCH, display: 'flex', justifyContent: 'center' }}
        >
          <Star on={star <= value} />
        </Pressable>
      ))}
    </div>
  )
}

function Star({ on }: { on: boolean }) {
  const filled = useToggleValue(on, 'pop')
  return (
    <span style={{ display: 'block', position: 'relative', width: SIZE, height: SIZE }}>
      <Icon name="star" size={SIZE} color={colors.line} />
      <span
        motion={{ scale: filled, opacity: filled }}
        style={{ position: 'absolute', inset: 0, display: 'block' }}
      >
        <Icon name="star" size={SIZE} solid color={colors.star} />
      </span>
    </span>
  )
}
