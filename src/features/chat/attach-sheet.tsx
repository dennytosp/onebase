import * as UI from 'one/ui'
import type { Work } from '#services'
import { Icon, Photo, Pressable, palette, radius, space, type } from '#shared'
import { AttachEmpty } from './attach-empty'

type AttachSheetProps = {
  open: boolean
  works: Work[]
  onOpenChange: (open: boolean) => void
  onPick: (workId: string) => void
  onBrowse: () => void
}

/** The system sheet with the bag laid out: tap a work and it goes into the conversation. Empty, it fits its words. */
export function AttachSheet({ open, works, onOpenChange, onPick, onBrowse }: AttachSheetProps) {
  return (
    <UI.Sheet.Root
      open={open}
      // No detent: the sheet is as tall as the works it holds, with no empty glass under them.
      onOpenChange={(next) => onOpenChange(next)}
    >
      <UI.Sheet.Viewport nativeSheet={{ presentationDragIndicator: 'visible' }}>
        <UI.Sheet.Backdrop style={{ backgroundColor: 'rgba(22, 19, 15, 0.36)' }} />
        <UI.Sheet.Popup
          data-testid="attach-sheet"
          style={{
            backgroundColor: palette.paper,
            padding: `${space.lg}px ${space.lg}px ${space.xxl}px`,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: space.md,
          }}
        >
          <header style={{ display: 'flex', alignItems: 'center', gap: space.sm, minHeight: 44 }}>
            <UI.Sheet.Title style={{ ...type.heading, flex: 1, color: palette.ink, paddingTop: 2 }}>
              From your bag
            </UI.Sheet.Title>
            <UI.Sheet.Close
              aria-label="Close"
              data-testid="attach-close"
              style={{
                width: 44,
                height: 44,
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 0,
                padding: 0,
                background: 'none',
              }}
            >
              <Icon name="close" size={22} />
            </UI.Sheet.Close>
          </header>
          {works.length === 0 ? (
            <AttachEmpty onBrowse={onBrowse} />
          ) : (
            <UI.Scroll showsVerticalScrollIndicator={false} style={{ flex: 1, minHeight: 0 }}>
              <p style={{ ...type.caption, color: palette.muted, paddingBottom: space.sm }}>
                TAP A WORK TO SEND IT
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: space.xs,
                }}
              >
                {works.map((work) => (
                  <Pressable
                    key={work.id}
                    label={`Send ${work.title}`}
                    onPress={() => onPick(work.id)}
                    testId={`attach-${work.id}`}
                    style={{
                      display: 'block',
                      width: '100%',
                      aspectRatio: '1 / 1',
                      borderRadius: radius.sm,
                      overflow: 'hidden',
                    }}
                  >
                    <Photo src={work.small} alt={work.title} color={work.color} cut={work.cut} />
                  </Pressable>
                ))}
              </div>
            </UI.Scroll>
          )}
        </UI.Sheet.Popup>
      </UI.Sheet.Viewport>
    </UI.Sheet.Root>
  )
}
