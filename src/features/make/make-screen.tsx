import { Icon, Pressable, palette, space, type } from '#shared'
import { BagPicker } from './components/bag-picker'
import { DiscardSlip } from './components/discard-slip'
import { EditorSlip } from './components/editor-slip'
import { PrintFrame } from './components/print-frame'
import { ShutterRow } from './components/shutter-row'
import { useMakeScreen } from './use-make-screen'

/** The till: shoot or pick a picture, crop it in the frame, ink it, name it, print it into the gallery. */
export function MakeScreen() {
  const make = useMakeScreen()
  const { source, editor, frame, insets } = make
  return (
    <main
      data-testid="make-screen"
      style={{
        position: 'relative',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: palette.ink,
        display: 'flex',
        flexDirection: 'column',
        paddingTop: insets.top,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 56,
          padding: `0 ${space.xs}px`,
        }}
      >
        <Pressable
          label="Close"
          onPress={make.close}
          testId="make-close"
          style={{
            width: 44,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="close" size={24} color={palette.onInk} />
        </Pressable>
        <h1
          style={{
            ...type.heading,
            color: palette.red,
            textTransform: 'uppercase',
            transform: 'rotate(-2deg)',
          }}
        >
          Make
        </h1>
        {source.cameraOn && source.state === 'ready' ? (
          <Pressable
            label="Switch camera"
            onPress={source.flip}
            testId="make-flip"
            style={{
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="flip" size={22} color={palette.onInk} />
          </Pressable>
        ) : (
          <span style={{ width: 44 }} />
        )}
      </div>
      <PrintFrame
        frame={frame}
        shot={source.shot}
        ink={editor.ink}
        size={editor.size}
        picture={editor.picture}
        drop={make.shotMotion}
        crop={editor.crop}
        camera={source.camera}
        cameraOn={source.cameraOn}
        cameraDead={source.cameraDead}
        denied={source.denied}
        facing={source.facing}
        onState={source.onState}
        onStart={() => void source.start()}
      />
      <div
        aria-hidden={source.shot ? true : undefined}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          paddingBottom: insets.bottom,
          pointerEvents: source.shot ? 'none' : 'auto',
        }}
      >
        <ShutterRow
          motion={make.rowMotion}
          ready={source.cameraOn && source.state === 'ready'}
          picking={source.picking}
          onLibrary={() => void source.library()}
          onShoot={() => void source.shoot()}
          onBag={() => source.setBagOpen(true)}
        />
      </div>
      {source.shot ? (
        // The keyboard lifts this holder; the slip feeds inside it, so the two moves never fight.
        <div
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}
          motion={make.liftMotion}
        >
          <EditorSlip
            motion={make.slipMotion}
            ink={editor.ink}
            kind={editor.kind}
            title={editor.title}
            busy={make.busy}
            failed={make.failed}
            onInk={editor.setInk}
            onKind={editor.setKind}
            onTitle={editor.setTitle}
            onZoomOut={editor.zoomOut}
            onZoomIn={editor.zoomIn}
            onReset={editor.reset}
            onRetake={() => void make.retake()}
            onPrint={make.print}
            bottom={insets.bottom}
          />
        </div>
      ) : null}
      {make.confirming ? (
        <DiscardSlip onKeep={make.keepEditing} onDiscard={make.discard} bottom={insets.bottom} />
      ) : null}
      <BagPicker
        open={source.bagOpen}
        works={make.bagged}
        onOpenChange={source.setBagOpen}
        onPick={source.fromBag}
      />
    </main>
  )
}
