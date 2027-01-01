import * as UI from 'one/ui'
import type { Work } from '#services'
import { Icon, Photo, Pressable, palette, radius, space, type } from '#shared'

type BagPickerProps = {
  open: boolean
  works: Work[]
  onOpenChange: (open: boolean) => void
  onPick: (id: string) => void
}

/** The system sheet with the works kept in the bag, to reprint one. */
export function BagPicker({ open, works, onOpenChange, onPick }: BagPickerProps) {
  return (
    <UI.Sheet.Root open={open} onOpenChange={onOpenChange}>
      <UI.Sheet.Viewport nativeSheet={{ presentationDragIndicator: 'visible' }}>
        <UI.Sheet.Backdrop style={{ backgroundColor: 'rgba(22, 19, 15, 0.45)' }} />
        <UI.Sheet.Popup
          data-testid="bag-picker"
          style={{
            backgroundColor: palette.paper,
            padding: space.lg,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: space.md,
            }}
          >
            <UI.Sheet.Title
              style={{ ...type.heading, color: palette.ink, textTransform: 'uppercase' }}
            >
              Reprint from your bag
            </UI.Sheet.Title>
            <UI.Sheet.Close
              aria-label="Close"
              style={{
                width: 44,
                height: 44,
                border: 0,
                padding: 0,
                background: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="close" size={22} />
            </UI.Sheet.Close>
          </div>
          {works.length ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: space.sm,
                overflowY: 'auto',
                scrollbarWidth: 'none',
              }}
            >
              {works.map((work) => (
                <Pressable
                  key={work.id}
                  label={`Reprint ${work.title}`}
                  onPress={() => onPick(work.id)}
                  testId={`source-${work.id}`}
                  style={{ display: 'block' }}
                >
                  <div style={{ aspectRatio: '1', borderRadius: radius.sm, overflow: 'hidden' }}>
                    <Photo src={work.small} alt={work.title} color={work.color} cut={work.cut} />
                  </div>
                </Pressable>
              ))}
            </div>
          ) : (
            <p style={{ ...type.body, color: palette.muted }}>
              Your bag is empty. Bag a work in the Gallery, then reprint it here in your own ink.
            </p>
          )}
        </UI.Sheet.Popup>
      </UI.Sheet.Viewport>
    </UI.Sheet.Root>
  )
}
