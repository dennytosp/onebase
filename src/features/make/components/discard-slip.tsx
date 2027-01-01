import { InkButton, palette, radius, space, type } from '#shared'

type DiscardSlipProps = { onKeep: () => void; onDiscard: () => void; bottom: number }

/** Leaving with an unprinted picture asks once, on paper, not in a system alert. */
export function DiscardSlip({ onKeep, onDiscard, bottom }: DiscardSlipProps) {
  return (
    <>
      {/* The editor behind waits for the answer: a tap anywhere above the slip means keep editing,
          and nothing under it takes the tap. A plain view would let touches through on iOS. */}
      <button
        type="button"
        aria-label="Keep editing"
        tabIndex={-1}
        onClick={onKeep}
        data-testid="discard-scrim"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          border: 0,
          padding: 0,
          backgroundColor: 'rgba(22, 19, 15, 0.45)',
        }}
      />
      <div
        role="alertdialog"
        aria-label="Discard this print?"
        data-testid="discard-slip"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 4,
          backgroundColor: palette.paper,
          borderTopLeftRadius: radius.lg,
          borderTopRightRadius: radius.lg,
          padding: `${space.lg}px ${space.lg}px ${bottom + space.lg}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: space.md,
        }}
      >
        <span style={{ ...type.heading, color: palette.ink, textTransform: 'uppercase' }}>
          Discard this print?
        </span>
        <span style={{ ...type.body, color: palette.muted }}>
          Nothing is kept until you print it.
        </span>
        <div style={{ display: 'flex', gap: space.sm }}>
          <div style={{ flex: 1, display: 'flex' }}>
            <InkButton
              label="Keep editing"
              tone="ink"
              wide
              onPress={onKeep}
              testId="keep-editing"
            />
          </div>
          <InkButton label="Discard" tone="outline" onPress={onDiscard} testId="discard" />
        </div>
      </div>
    </>
  )
}
