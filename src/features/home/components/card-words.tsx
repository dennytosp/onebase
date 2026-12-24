import type { Feature } from '#catalog'
import { palette, space, type } from '#shared'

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
