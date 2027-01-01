import { palette, radius, type } from '#shared'
import { useStampPop } from './use-stamp-pop'

type RemindedStampProps = { on: boolean }

/** A small red stamp in the poster's corner: this one is on your list. */
export function RemindedStamp({ on }: RemindedStampProps) {
  const pop = useStampPop(on)
  if (pop.reduced && !on) return null
  return (
    <div
      aria-hidden="true"
      data-testid="drop-stamp"
      motion={pop.reduced ? undefined : pop.motion}
      style={{ position: 'absolute', top: 14, right: 14, pointerEvents: 'none' }}
    >
      <div
        style={{
          padding: '5px 10px 1px',
          backgroundColor: palette.paper,
          border: `3px solid ${palette.red}`,
          borderRadius: radius.sm,
          transform: 'rotate(-8deg)',
        }}
      >
        <span style={{ ...type.heading, color: palette.red, display: 'block' }}>Set</span>
      </div>
    </div>
  )
}
