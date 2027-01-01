import type { Value } from 'one/values'
import { Pressable, palette } from '#shared'
import { RoundButton } from './round-button'

type ShutterRowProps = {
  motion: { translateY: Value<number>; opacity: Value<number> }
  ready: boolean
  picking: boolean
  onLibrary: () => void
  onShoot: () => void
  onBag: () => void
}

/** Where a picture comes from: the library, the shutter, or a work already in the bag. */
export function ShutterRow({ motion, ready, picking, onLibrary, onShoot, onBag }: ShutterRowProps) {
  return (
    <div
      motion={motion}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        width: '100%',
      }}
    >
      <RoundButton
        icon="image"
        label="Pick from your library"
        caption="Library"
        onPress={onLibrary}
        disabled={picking}
        testId="make-library"
      />
      <Pressable
        label="Take the picture"
        onPress={onShoot}
        disabled={!ready}
        testId="shutter"
        style={{
          width: 76,
          height: 76,
          borderRadius: 38,
          border: `4px solid ${palette.onInk}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: ready ? 1 : 0.35,
          boxSizing: 'border-box',
        }}
      >
        <span style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: palette.red }} />
      </Pressable>
      <RoundButton
        icon="bag"
        label="Reprint a work from your bag"
        caption="Bag"
        onPress={onBag}
        testId="make-bag"
      />
    </div>
  )
}
