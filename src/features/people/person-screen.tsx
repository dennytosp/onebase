import { below, InkButton, palette, Stamp, space } from '#shared'
import { BackButton } from './components/back-button'
import { FollowButton } from './components/follow-button'
import { PersonReceipt } from './components/person-receipt'
import { PersonTorn } from './components/person-torn'
import { PersonWorks } from './components/person-works'
import { usePersonScreen } from './use-person-screen'

/** A person's page, pushed over the tabs: their receipt, then what they made. */
export function PersonScreen() {
  const screen = usePersonScreen()
  if (!screen.found) return <PersonTorn handle={screen.handle} onBack={screen.back} />
  return (
    <main
      data-testid="person-screen"
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        overflowY: 'auto',
        scrollbarWidth: 'none',
        backgroundColor: palette.ground,
        padding: `${below('top', space.xs)} ${space.lg}px ${below('bottom', space.xxl)}`,
        display: 'flex',
        flexDirection: 'column',
        gap: space.lg,
      }}
    >
      <div style={{ marginLeft: -space.md, marginBottom: -space.sm }}>
        <BackButton onPress={screen.back} testId="person-back" />
      </div>
      <PersonReceipt
        name={screen.name}
        handle={screen.handle}
        line={screen.line}
        member={screen.member}
        counts={screen.counts}
      >
        {screen.self ? null : (
          <>
            <FollowButton on={screen.followed} name={screen.name} onPress={screen.follow} />
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              <InkButton
                label="Message"
                icon="chat"
                tone="red"
                onPress={screen.message}
                testId="person-message"
              />
            </div>
          </>
        )}
      </PersonReceipt>
      <Stamp as="h2" size="heading" tilt={-1}>
        {screen.worksTitle}
      </Stamp>
      <PersonWorks cols={screen.cols} hiddenId={screen.hiddenId} empty={screen.empty} />
    </main>
  )
}
