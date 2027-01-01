import { InkButton, Page } from '#shared'
import { DemoCaption } from './demo-caption'
import { IdlePanel } from './idle-panel'
import { LookingPanel } from './looking-panel'
import { SwapSheet } from './swap-sheet'
import { useNearbyScreen } from './use-nearby-screen'

/** The swap meet: find people in the same room and trade a work from your bag for theirs. */
export function NearbyScreen() {
  const screen = useNearbyScreen()
  const { looking, swap } = screen
  return (
    <Page
      tab="nearby"
      title={screen.title}
      testId="nearby-screen"
      aside={
        looking.looking ? (
          <InkButton label="Stop" tone="outline" onPress={looking.stop} testId="nearby-stop" />
        ) : (
          <div aria-hidden="true" style={{ height: 52 }} />
        )
      }
    >
      {looking.looking ? (
        <LookingPanel
          handle={screen.handle}
          peers={looking.peers}
          pulse={screen.pulse}
          onPick={swap.pick}
        />
      ) : (
        <IdlePanel onStart={looking.start} />
      )}
      {screen.demo ? <DemoCaption /> : null}
      <SwapSheet
        open={swap.open}
        peer={swap.peer}
        phase={swap.phase}
        given={swap.given}
        bagged={screen.bagged}
        onClose={swap.close}
        onChoose={swap.choose}
        onGallery={screen.openGallery}
      />
    </Page>
  )
}
