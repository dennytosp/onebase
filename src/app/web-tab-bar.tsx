import { Link, useScreen } from 'one'
import { below, Icon, palette, space, type } from '#shared'
import { TABS } from './tabs'

/**
 * The tab bar of the web. Native targets ignore it and draw the system's own; on the web it keeps the
 * bar at the bottom of the window, in the app's type, under a page that fills the rest.
 */
export function WebTabBar() {
  const { screens, focused } = useScreen()
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, minHeight: 0 }}>{focused?.element}</div>
      <div
        role="tablist"
        aria-label="Tabs"
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: `${space.sm}px ${space.xs}px ${below('bottom', space.sm)}`,
          borderTop: `1px solid ${palette.line}`,
          backgroundColor: palette.ground,
        }}
      >
        {screens.map((screen) => {
          const tab = TABS.find((entry) => entry.route === screen.name)
          const color = screen.isFocused ? palette.red : palette.muted
          return (
            <Link
              key={screen.key}
              href={screen.href as never}
              role="tab"
              aria-selected={screen.isFocused}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                // Five tabs share the width evenly and never push the window sideways.
                flex: 1,
                minWidth: 0,
                maxWidth: 96,
                minHeight: 44,
                padding: `${space.xs}px 0`,
                textDecoration: 'none',
                color,
              }}
            >
              {tab ? (
                <Icon name={tab.icon} size={24} color={color} solid={screen.isFocused} />
              ) : null}
              <span
                style={{
                  ...type.caption,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  color,
                }}
              >
                {String(screen.options.title ?? screen.name)}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
