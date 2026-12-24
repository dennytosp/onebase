import { brand } from '#brand'
import { below, palette, space, type } from '#shared'
import { MorphMark } from './morph-mark'

type HomeHeaderProps = {
  count: number
  /** The mark is still on its way here. */
  waiting: boolean
}

export function HomeHeader({ count, waiting }: HomeHeaderProps) {
  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: space.lg,
        paddingTop: below('top', 18),
        paddingInline: space.xl,
        paddingBottom: space.xl,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: space.md }}>
        <MorphMark waiting={waiting} />
        <span style={{ ...type.label, color: palette.mist }}>
          {count === 1 ? '1 piece' : `${count} pieces`}, built with One
        </span>
      </div>
      <h1 style={{ ...type.display, color: palette.white }}>{brand.name}</h1>
    </header>
  )
}
