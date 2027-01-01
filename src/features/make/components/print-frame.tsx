import type { CameraHandle } from 'one'
import * as UI from 'one/ui'
import type { Value } from 'one/values'
import type { RefObject } from 'react'
import type { Treatment } from '#services'
import { InkButton, PrintedPhoto, palette, radius, space, type } from '#shared'
import type { CameraState, Shot } from '../hooks/use-source'
import type { Size } from '../lib/frame'

type PrintFrameProps = {
  frame: Size
  shot: Shot | null
  ink: Treatment
  size: Size
  picture: { translateX: Value<number>; translateY: Value<number>; scale: Value<number> }
  drop: { translateY: Value<number> }
  crop: (target: unknown) => (() => void) | undefined
  camera: RefObject<CameraHandle | null>
  cameraOn: boolean
  cameraDead: boolean
  denied: boolean
  facing: 'back' | 'front'
  onState: (state: CameraState) => void
  onStart: () => void
}

/** The 4:5 aperture: the camera looks through it, the shot freezes in it, the crop is what it shows. */
export function PrintFrame(props: PrintFrameProps) {
  const { frame, shot, size } = props
  return (
    <div
      data-testid="crop-frame"
      ref={props.crop}
      style={{
        position: 'relative',
        width: frame.width,
        height: frame.height,
        overflow: 'hidden',
        borderRadius: radius.sm,
        backgroundColor: '#24201b',
        touchAction: 'none',
        alignSelf: 'center',
      }}
    >
      {shot ? (
        <div motion={props.drop} style={{ position: 'absolute', inset: 0 }}>
          <div
            motion={props.picture}
            style={{
              position: 'absolute',
              left: (frame.width - size.width) / 2,
              top: (frame.height - size.height) / 2,
              width: size.width,
              height: size.height,
            }}
          >
            <PrintedPhoto src={shot.uri} alt="Your picture" treatment={props.ink} />
          </div>
        </div>
      ) : props.cameraOn && !props.cameraDead ? (
        <UI.Camera
          ref={props.camera}
          style={{ position: 'absolute', inset: 0 }}
          active
          facing={props.facing}
          codeTypes={[]}
          onStateChange={props.onState}
        />
      ) : (
        <div
          data-testid="no-camera"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: space.md,
            padding: space.xl,
            textAlign: 'center',
          }}
        >
          <span style={{ ...type.heading, color: palette.onInk, textTransform: 'uppercase' }}>
            {props.cameraDead ? 'No camera here' : 'Point. Shoot. Print.'}
          </span>
          <span style={{ ...type.caption, color: 'rgba(251, 249, 244, 0.7)' }}>
            {props.denied
              ? 'Camera is off for kraft. Turn it on in Settings, or pick a picture below.'
              : props.cameraDead
                ? 'Pick a picture from your library or reprint one from your bag.'
                : 'Or pick a picture from your library, or reprint one from your bag.'}
          </span>
          {props.cameraDead || props.denied ? null : (
            <InkButton
              label="Camera"
              icon="camera"
              tone="red"
              onPress={props.onStart}
              testId="make-camera"
            />
          )}
        </div>
      )}
      {/* Corner marks: the frame reads as a print area, not a window. */}
      {[0, 1, 2, 3].map((corner) => (
        <span
          key={corner}
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 18,
            height: 18,
            pointerEvents: 'none',
            borderColor: palette.onInk,
            borderStyle: 'solid',
            borderWidth: 0,
            ...(corner < 2 ? { top: 8, borderTopWidth: 2 } : { bottom: 8, borderBottomWidth: 2 }),
            ...(corner % 2 === 0
              ? { left: 8, borderLeftWidth: 2 }
              : { right: 8, borderRightWidth: 2 }),
          }}
        />
      ))}
    </div>
  )
}
