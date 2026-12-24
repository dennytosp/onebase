import { useInterpolate, type Value } from 'one/values'
import { type } from '#shared'
import type { Act } from '../data'
import type { EncoreLayout } from '../lib/layout'
import { colors } from '../theme'
import { Stars } from './stars'

type ActWordsProps = {
  act: Act
  own: Value<number>
  layout: EncoreLayout
  stars: number
  /** On the open page the stars can be given. */
  live: boolean
  onRate: (stars: number) => void
}

/** Name, kinds and stars. They keep their size and only travel with the photograph. */
export function ActWords({ act, own, layout, stars, live, onRate }: ActWordsProps) {
  const translateY = useInterpolate(own, [0, 1], [layout.words.card, layout.words.page])
  const scale = useInterpolate(own, [0, 1], [1, 1.14])
  return (
    <div
      motion={{ translateY, scale }}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        transformOrigin: '50% 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: colors.ink,
      }}
    >
      <h2 style={{ ...type.title, fontSize: 25, lineHeight: '28px' }}>{act.name}</h2>
      <div style={{ display: 'flex', gap: 6, marginTop: 9 }}>
        {act.tags.map((tag) => (
          <span
            key={tag}
            style={{
              ...type.micro,
              fontWeight: 500,
              padding: '4px 10px',
              borderRadius: 11,
              border: `1px solid ${colors.line}`,
              color: colors.soft,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
      <Stars name={act.name} value={stars} live={live} onRate={onRate} />
    </div>
  )
}
