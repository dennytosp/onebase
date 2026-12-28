import { Mark } from './components/mark'
import { Note } from './components/note'
import { TabPage } from './components/tab-page'
import { HOME_MARK } from './lib/splash'
import { useHomeScreen } from './use-home-screen'

/** The first tab, under the mark the launch flew here. An app replaces what is in it. */
export function HomeScreen() {
  const screen = useHomeScreen()
  return (
    <TabPage
      title={screen.title}
      leading={
        // Hidden while the launch mark is on its way, so two marks never show at once.
        <div data-testid="home-mark" style={{ opacity: screen.landed ? 1 : 0 }}>
          <Mark size={HOME_MARK} />
        </div>
      }
    >
      <Note text={screen.note} />
    </TabPage>
  )
}
