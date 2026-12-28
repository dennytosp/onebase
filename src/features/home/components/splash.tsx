import type { Value } from 'one/values'
import { palette } from '#shared'
import { Mark } from './mark'

type SplashProps = {
  box: { left: number; top: number; size: number }
  motion: { translateX: Value<number>; translateY: Value<number>; scale: Value<number> }
  ground: Value<number>
}

/** The launch screen, drawn again by the app: its ground fades while its mark flies home. */
export function Splash({ box, motion, ground }: SplashProps) {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, zIndex: 100, pointerEvents: 'none' }}
    >
      <div
        motion={{ opacity: ground }}
        style={{ position: 'absolute', inset: 0, backgroundColor: palette.ground }}
      />
      <div
        motion={motion}
        style={{
          position: 'absolute',
          left: box.left,
          top: box.top,
          width: box.size,
          height: box.size,
        }}
      >
        <Mark size={box.size} />
      </div>
    </div>
  )
}
