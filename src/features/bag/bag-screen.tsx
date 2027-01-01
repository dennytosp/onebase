import { InkButton, Page, palette, Stamp, space, type } from '#shared'
import { IdReceipt } from './components/id-receipt'
import { KeptTile } from './components/kept-tile'
import { useBagScreen } from './use-bag-screen'

/** Your bag: the receipt you were given, a contact sheet of what you kept, and the way out. */
export function BagScreen() {
  const screen = useBagScreen()
  return (
    <Page
      tab="bag"
      title="Bag"
      testId="bag"
      aside={
        <span
          style={{ ...type.label, color: palette.red, paddingBottom: 6 }}
          data-testid="bag-items"
        >
          {screen.kept.length} kept
        </span>
      }
    >
      <IdReceipt
        name={screen.name}
        handle={screen.handle}
        interests={screen.interests}
        since={screen.since}
        count={screen.kept.length}
        reminders={screen.reminders}
      />
      {screen.kept.length ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: space.sm,
          }}
        >
          {screen.kept.map((work) => (
            <KeptTile
              key={work.id}
              work={work}
              hidden={screen.hiddenId === work.id}
              onOpen={screen.open}
            />
          ))}
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: space.md,
            padding: `${space.lg}px 0`,
          }}
        >
          <Stamp size="heading" framed tilt={-3}>
            Empty bag
          </Stamp>
          <p style={{ ...type.body, color: palette.muted }}>
            Tap the bag on any work in the Gallery and it lands here.
          </p>
          <InkButton
            label="Open the Gallery"
            icon="grid"
            onPress={screen.gallery}
            testId="bag-gallery"
          />
        </div>
      )}
      <InkButton
        label={screen.leaving ? 'Closing…' : 'Close my bag'}
        tone="outline"
        wide
        disabled={screen.leaving}
        onPress={() => void screen.leave()}
        testId="sign-out"
      />
      <p style={{ ...type.caption, color: palette.muted, textAlign: 'center' }}>
        Closing signs you out. What you kept stays on this phone.
      </p>
    </Page>
  )
}
