import { Tabs } from 'one'
import { fixed, Icon } from '#shared'
import { Splash } from './components/splash'
import { WebTabBar } from './components/web-tab-bar'
import { useSplash } from './hooks/use-splash'
import { TABS } from './tabs'

/** The bar draws the icon's shape into a template image and tints it itself. */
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
 * Home: the system's own tab bar, a UITabBarController on iOS, the Material bar on Android, the
 * toolbar on the Mac and a plain bar on the web. Each tab keeps its own scroll. The launch lies over
 * all of it, the bar included, until its mark has flown to the home tab.
 */
export function HomeTabs() {
  const splash = useSplash()
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          // The bar is native: it takes a plain color, not a light-dark pair.
          tabBarActiveTintColor: fixed.light.accent,
        }}
      >
        {TABS.map((tab) => (
          <Tabs.Screen
            key={tab.route}
            name={tab.route}
            options={{
              title: tab.title,
              tabBarIcon: iconOf(tab.icon),
            }}
          />
        ))}
        <WebTabBar />
      </Tabs>
      {splash.plays ? (
        <Splash box={splash.box} motion={splash.motion} ground={splash.ground} />
      ) : null}
    </>
  )
}
