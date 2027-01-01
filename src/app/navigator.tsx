import { Presentations, Protected, Stack } from 'one'
import { brand } from '#brand'
import { account, holdLaunch, useStored } from '#services'
import { palette } from '#shared'
import { WorkView } from '../features/work'
import { BagCover } from './bag-cover'
import { useLaunch } from './use-launch'
import { WebModal } from './web-modal'
import '../shared/theme/app.css'

// The cover lets the still launch screen go once it has drawn the same shut bag over it.
holdLaunch()

/**
 * Who is here decides what exists: a person with a bag sees the tabs and what opens from them,
 * anyone else sees the welcome. The bag lies over both while that changes.
 */
export function Navigator() {
  useLaunch()
  const signedIn = useStored(account) !== null
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: palette.ground,
      }}
    >
      <Presentations web={{ modal: WebModal }}>
        <Stack
          screenOptions={{ headerShown: false, title: brand.name, hidesBottomBarWhenPushed: true }}
        >
          <Protected guard={signedIn} redirectTo="/welcome">
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="chat/[id]" />
            <Stack.Screen name="people/[handle]" />
            <Stack.Screen
              name="make"
              options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }}
            />
          </Protected>
          <Protected guard={!signedIn} redirectTo="/">
            <Stack.Screen name="welcome" options={{ animation: 'none' }} />
          </Protected>
        </Stack>
      </Presentations>
      <WorkView />
      <BagCover />
    </div>
  )
}
