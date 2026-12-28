import { Note } from './components/note'
import { TabPage } from './components/tab-page'
import { useExploreScreen } from './use-explore-screen'

/** The second tab. An app replaces what is in it. */
export function ExploreScreen() {
  const screen = useExploreScreen()
  return (
    <TabPage title={screen.title}>
      <Note text={screen.note} />
    </TabPage>
  )
}
