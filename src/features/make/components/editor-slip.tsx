import type { Value } from 'one/values'
import type { Kind, Treatment } from '#services'
import { InkButton, Perforation, palette, radius, StampChip, space, type } from '#shared'
import { RoundButton } from './round-button'

const INKS: { id: Treatment; label: string }[] = [
  { id: 'original', label: 'Original' },
  { id: 'riso', label: 'Riso' },
  { id: 'ink', label: 'Ink' },
  { id: 'kraft', label: 'Kraft' },
]
const KINDS: { id: Kind; label: string }[] = [
  { id: 'fashion', label: 'Fashion' },
  { id: 'art', label: 'Art' },
  { id: 'object', label: 'Objects' },
]

type EditorSlipProps = {
  motion: { translateY: Value<number> }
  ink: Treatment
  kind: Kind
  title: string
  busy: boolean
  failed: boolean
  onInk: (ink: Treatment) => void
  onKind: (kind: Kind) => void
  onTitle: (title: string) => void
  onZoomOut: () => void
  onZoomIn: () => void
  onReset: () => void
  onRetake: () => void
  onPrint: () => void
  bottom: number
}

/** The paper slip fed out under the frame: the ink, what it is, its name, and Print. */
export function EditorSlip(props: EditorSlipProps) {
  return (
    <div
      motion={props.motion}
      data-testid="editor-slip"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: palette.paper,
        borderTopLeftRadius: radius.lg,
        borderTopRightRadius: radius.lg,
        padding: `${space.md}px ${space.lg}px ${props.bottom + space.md}px`,
        display: 'flex',
        flexDirection: 'column',
        gap: space.sm,
        boxShadow: '0 -12px 30px rgba(0, 0, 0, 0.35)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={LABEL}>Crop</span>
        <div style={{ display: 'flex', gap: 2, backgroundColor: palette.ink, borderRadius: 22 }}>
          <RoundButton icon="minus" label="Zoom out" onPress={props.onZoomOut} testId="zoom-out" />
          <RoundButton
            icon="undo"
            label="Fit the picture"
            onPress={props.onReset}
            testId="crop-reset"
          />
          <RoundButton icon="plus" label="Zoom in" onPress={props.onZoomIn} testId="zoom-in" />
        </div>
      </div>
      <div style={ROW}>
        <span style={LABEL}>Ink</span>
        <div style={CHIPS}>
          {INKS.map((ink) => (
            <StampChip
              key={ink.id}
              label={ink.label}
              selected={props.ink === ink.id}
              onPress={() => props.onInk(ink.id)}
              testId={`ink-${ink.id}`}
            />
          ))}
        </div>
      </div>
      <div style={ROW}>
        <span style={LABEL}>Kind</span>
        <div style={CHIPS}>
          {KINDS.map((kind) => (
            <StampChip
              key={kind.id}
              label={kind.label}
              selected={props.kind === kind.id}
              onPress={() => props.onKind(kind.id)}
              testId={`make-kind-${kind.id}`}
            />
          ))}
        </div>
      </div>
      <Perforation />
      <input
        data-testid="make-title"
        aria-label="Name this print"
        placeholder="Name this print"
        value={props.title}
        onChange={(event) => props.onTitle(event.currentTarget.value)}
        style={{
          ...type.mono,
          color: palette.ink,
          minHeight: 44,
          border: 0,
          borderBottom: `2px solid ${palette.ink}`,
          backgroundColor: 'transparent',
          padding: 0,
          outline: 'none',
        }}
      />
      {props.failed ? (
        <span role="alert" style={{ ...type.caption, color: palette.red }}>
          The print did not keep. Your edits are still here: try again.
        </span>
      ) : null}
      <div style={{ display: 'flex', gap: space.sm }}>
        <InkButton
          label="Retake"
          tone="outline"
          onPress={props.onRetake}
          testId="make-retake"
          disabled={props.busy}
        />
        <div style={{ flex: 1, display: 'flex' }}>
          <InkButton
            label={props.busy ? 'Printing…' : 'Print it'}
            tone="red"
            wide
            onPress={props.onPrint}
            disabled={props.busy}
            testId="make-print"
          />
        </div>
      </div>
    </div>
  )
}

/** Every row of the slip reads the same way: its name in one column, its controls beside it. */
const ROW = { display: 'flex', alignItems: 'center', gap: space.sm } as const
const LABEL = { ...type.label, color: palette.muted, width: 48, flexShrink: 0 } as const
const CHIPS = { display: 'flex', flexWrap: 'wrap', gap: space.xs, flex: 1 } as const
