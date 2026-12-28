import { Stack } from 'one'
import { brand } from '#brand'
import { holdLaunch } from '#services'
import '../shared/theme/app.css'

// The home tab lets the still launch screen go once it has drawn the same mark over it.
holdLaunch()

/**
 * The tabs, with every page an app adds over them. Pages are pushed, raised as sheets or shown
 * as modals by the system; see "Pick the transition" in docs/motion.md.
 */
export function Navigator() {
  return (
    <Stack screenOptions={{ headerShown: false, title: brand.name }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  )
}
