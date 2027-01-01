import { Page, StampChip, space } from '#shared'
import { FollowingEmpty } from './components/following-empty'
import { GalleryAside } from './components/gallery-aside'
import { WorkTile } from './components/work-tile'
import { useGalleryScreen } from './use-gallery-screen'

/** Everything worth bagging, at its own shape, two columns on a phone. */
export function GalleryScreen() {
  const gallery = useGalleryScreen()
  return (
    <Page
      tab="index"
      title="kraft"
      testId="gallery"
      aside={
        <GalleryAside
          greeting={gallery.greeting}
          count={gallery.count}
          onMe={gallery.openMe}
          onMake={gallery.make}
        />
      }
    >
      <div
        ref={gallery.anchor}
        role="tablist"
        aria-label="Kinds"
        // One row that runs off the edge: a second row of chips pushes the grid down for nothing.
        style={{
          display: 'flex',
          gap: space.sm,
          overflowX: 'auto',
          scrollbarWidth: 'none',
          margin: `0 -${space.lg}px`,
          padding: `0 ${space.lg}px`,
          flexShrink: 0,
        }}
      >
        {gallery.chips.map((entry) => (
          <StampChip
            key={entry.id}
            label={entry.label}
            selected={gallery.kind === entry.id}
            onPress={() => gallery.choose(entry.id)}
            testId={`kind-${entry.id}`}
          />
        ))}
      </div>
      {gallery.empty ? <FollowingEmpty /> : null}
      <div style={{ display: 'flex', gap: space.md, alignItems: 'flex-start' }}>
        {gallery.cols.map((col, index) => (
          <div
            // Columns are positions, not items: their index is their identity.
            key={index}
            style={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: space.lg,
            }}
          >
            {col.map((work) => (
              <WorkTile
                key={work.id}
                work={work}
                hidden={gallery.hiddenId === work.id}
                onMaker={gallery.openMaker}
              />
            ))}
          </div>
        ))}
      </div>
    </Page>
  )
}
