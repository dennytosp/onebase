import { below, Icon, Photo, Pressable, PrintedPhoto, palette, space } from '#shared'
import { WorkInfo } from './components/work-info'
import { useWorkView } from './use-work-view'

/** A work opened over the whole app, grown out of the tile that was tapped. */
export function WorkView() {
  const view = useWorkView()
  const { work, hero } = view
  if (!work) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      data-testid="work-view"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 50,
        pointerEvents: view.closing ? 'none' : 'auto',
      }}
    >
      <div
        motion={{ opacity: view.mat }}
        style={{ position: 'absolute', inset: 0, backgroundColor: palette.ink }}
      />
      <div
        ref={view.pull}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: hero.height,
          touchAction: 'none',
        }}
      >
        <div
          motion={view.motion}
          style={{
            position: 'absolute',
            left: hero.left,
            top: hero.top,
            width: hero.width,
            height: hero.height,
            overflow: 'hidden',
          }}
        >
          <div
            motion={view.picture}
            style={{ position: 'relative', width: '100%', height: '100%' }}
          >
            {/* The small picture the tile already decoded holds the place until the large one does:
                no flat colour ever stands in for the photograph in flight. */}
            {work.small === work.src ? null : (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Photo src={work.small} alt="" color="transparent" cut={work.cut} />
              </div>
            )}
            <PrintedPhoto
              src={work.src}
              alt={work.title}
              color="transparent"
              treatment={work.treatment}
              cut={work.cut}
            />
          </div>
        </div>
      </div>
      <div
        // A new work (from More by) starts its details at the top, not where the last one was read.
        key={work.id}
        motion={view.paper}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: hero.height - 12,
          bottom: 0,
          backgroundColor: palette.paper,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          padding: `${space.lg}px ${space.lg}px ${below('bottom', space.xl)}`,
          boxSizing: 'border-box',
        }}
      >
        <WorkInfo
          work={work}
          maker={view.maker}
          more={view.more}
          onMessage={view.message}
          mine={view.mine}
          onProfile={view.profile}
          onRemove={view.remove}
          onOpen={view.open}
        />
      </div>
      <div style={{ position: 'absolute', top: below('top', space.sm), left: space.sm }}>
        <Pressable
          label="Close"
          onPress={view.close}
          testId="work-close"
          style={{
            width: 44,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            motion={{ opacity: view.mat }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 4,
              backgroundColor: 'rgba(22, 19, 15, 0.72)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="close" size={20} color={palette.onInk} />
          </span>
        </Pressable>
      </div>
    </div>
  )
}
