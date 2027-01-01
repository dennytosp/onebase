import { Tabs, usePathname } from 'one'
import { fixed, Icon, reselect } from '#shared'
import { TABS } from './tabs'
import { WebTabBar } from './web-tab-bar'

/** What the bar passes to an icon. */
type TabIconProps = { color?: unknown; size: number; focused: boolean }

const iconOf = (name: (typeof TABS)[number]['icon']) =>
  function TabIcon({ color, size, focused }: TabIconProps) {
    return (
      <Icon
        name={name}
        size={size}
        color={typeof color === 'string' ? color : undefined}
        solid={focused}
      />
    )
  }

/**
 * The system's own tab bar: a UITabBarController on iOS, the toolbar on the Mac and a plain bar on
 * the web. Each tab keeps its own scroll.
 */
export function KraftTabs() {
  const path = usePathname()
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // The bar is native: it takes a plain color.
        tabBarActiveTintColor: fixed.light.accent,
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.route}
          name={tab.route}
          // Pressing the tab that is already showing takes its page back to the top, as iOS does.
          listeners={{
            tabPress: () => {
              if (path === pathOf(tab.route)) reselect(tab.route)
            },
          }}
          options={{ title: tab.title, tabBarIcon: iconOf(tab.icon) }}
        />
      ))}
      <WebTabBar />
    </Tabs>
  )
}

function pathOf(route: string) {
  return route === 'index' ? '/' : `/${route}`
}
