import { useWindowSize } from 'one'
import { useInterpolate } from 'one/values'
import { papers } from '#services'
import { BagWalls, CLAMP, cover, mouthFor, Seal, useCoverShown } from '#shared'

/** The shut bag over the whole app, with the seal where the launch screen has it. */
export function BagCover() {
  const shown = useCoverShown()
  const { width, height } = useWindowSize()
  const seal = useInterpolate(cover, [0, 0.35], [1, 0], CLAMP)
  const lift = useInterpolate(cover, [0, 0.35], [1, 0.8], CLAMP)
  if (!shown) return null
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, zIndex: 100, pointerEvents: 'none' }}
    >
      <BagWalls
        open={cover}
        width={width}
        height={height}
        mouth={mouthFor(width, height)}
        paper={papers[0]}
        testId="bag-cover"
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Seal size={88} motion={{ opacity: seal, scale: lift }} />
      </div>
    </div>
  )
}
