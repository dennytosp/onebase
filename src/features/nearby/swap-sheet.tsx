import * as UI from 'one/ui'
import type { Peer } from '#services'
import { Icon, palette, radius, space, type } from '#shared'
import { SwapChoice } from './swap-choice'
import { SwapDone } from './swap-done'
import { SwapOffering } from './swap-offering'
import type { SwapPhase } from './use-swap'

type SwapSheetProps = {
  open: boolean
  peer: Peer | null
  phase: SwapPhase
  given: string | null
  bagged: string[]
  onClose: () => void
  onChoose: (workId: string) => void
  onGallery: () => void
}

/** Picking what to offer is a sheet: it lifts over the room and drags back down to cancel. */
export function SwapSheet({
  open,
  peer,
  phase,
  given,
  bagged,
  onClose,
  onChoose,
  onGallery,
}: SwapSheetProps) {
  return (
    <UI.Sheet.Root open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <UI.Sheet.Viewport nativeSheet={{ presentationDragIndicator: 'visible' }}>
        <UI.Sheet.Backdrop style={{ backgroundColor: 'rgba(22, 19, 15, 0.32)' }} />
        <UI.Sheet.Popup
          style={{
            backgroundColor: palette.paper,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
            padding: `${space.lg}px ${space.lg}px calc(env(safe-area-inset-bottom, 0px) + ${space.xl}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: space.md,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: space.sm }}>
            <UI.Sheet.Title
              style={{
                ...type.label,
                color: palette.ink,
                flex: 1,
                minWidth: 0,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {peer ? `Swap with @${peer.handle}` : 'Swap'}
            </UI.Sheet.Title>
            <UI.Sheet.Close
              aria-label="Close"
              style={{
                width: 44,
                height: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 0,
                background: 'none',
                padding: 0,
                marginRight: -10,
              }}
            >
              <Icon name="close" size={22} />
            </UI.Sheet.Close>
          </div>
          {peer === null ? null : phase === 'choosing' ? (
            <SwapChoice peer={peer} bagged={bagged} onChoose={onChoose} onGallery={onGallery} />
          ) : phase === 'offering' ? (
            <SwapOffering peer={peer} given={given} />
          ) : (
            <SwapDone peer={peer} onDone={onClose} />
          )}
        </UI.Sheet.Popup>
      </UI.Sheet.Viewport>
    </UI.Sheet.Root>
  )
}
