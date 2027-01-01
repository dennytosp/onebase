import * as UI from 'one/ui'
import { Icon, palette, radius, space } from '#shared'
import { DropDetail } from './drop-detail'
import type { DropView } from './drop-view'

type DropSheetProps = {
  open: boolean
  card: DropView | undefined
  onOpenChange: (open: boolean) => void
  onRemind: (id: string) => void
}

/** The system sheet: drag it down or tap outside to put the drop back in the list. */
export function DropSheet({ open, card, onOpenChange, onRemind }: DropSheetProps) {
  return (
    <UI.Sheet.Root open={open} onOpenChange={(next) => onOpenChange(next)} snapPoints={[0.88]}>
      <UI.Sheet.Viewport nativeSheet={{ presentationDragIndicator: 'visible' }}>
        <UI.Sheet.Backdrop style={{ backgroundColor: 'rgba(22, 19, 15, 0.36)' }} />
        <UI.Sheet.Popup
          data-testid="drop-sheet"
          style={{
            backgroundColor: palette.paper,
            padding: 0,
            paddingBottom: space.xxl,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
            position: 'relative',
            // The paper fills the whole detent, not only what it holds.
            height: '100%',
            boxSizing: 'border-box',
          }}
        >
          <UI.Sheet.Close
            aria-label="Close"
            data-testid="drop-close"
            style={{
              position: 'absolute',
              top: space.sm,
              right: space.sm,
              zIndex: 2,
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 0,
              padding: 0,
              background: 'none',
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: radius.sm,
                backgroundColor: 'rgba(22, 19, 15, 0.72)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="close" size={18} color={palette.onInk} />
            </span>
          </UI.Sheet.Close>
          {card ? <DropDetail card={card} onRemind={() => onRemind(card.drop.id)} /> : null}
        </UI.Sheet.Popup>
      </UI.Sheet.Viewport>
    </UI.Sheet.Root>
  )
}
