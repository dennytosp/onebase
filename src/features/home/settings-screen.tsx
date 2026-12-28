import { palette, radius, space, type } from '#shared'
import { ChoiceRow } from './components/choice-row'
import { TabPage } from './components/tab-page'
import { useSettingsScreen } from './use-settings-screen'

/** The last tab: the light or dark choice, the one setting every app has. */
export function SettingsScreen() {
  const screen = useSettingsScreen()
  return (
    <TabPage title="Settings">
      <section style={{ display: 'flex', flexDirection: 'column', gap: space.sm }}>
        <h2 style={{ ...type.caption, color: palette.muted, paddingLeft: space.lg }}>Appearance</h2>
        <div
          style={{
            backgroundColor: palette.surface,
            borderRadius: radius.md,
            overflow: 'hidden',
          }}
        >
          {screen.schemes.map((scheme, index) => (
            <div
              key={scheme.id}
              style={{ borderTop: index === 0 ? undefined : `1px solid ${palette.line}` }}
            >
              <ChoiceRow
                label={scheme.label}
                selected={scheme.id === screen.setting}
                onPress={() => screen.choose(scheme.id)}
                testId={`scheme-${scheme.id}`}
              />
            </div>
          ))}
        </div>
      </section>
    </TabPage>
  )
}
