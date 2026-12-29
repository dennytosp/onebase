import type { ReactNode } from 'react'
import { below, palette, space, type } from '#shared'

type TabPageProps = { title: string; leading?: ReactNode; children: ReactNode }

/** One tab: its title, with what leads it, then its content, scrolling under the status bar. */
export function TabPage({ title, leading, children }: TabPageProps) {
  return (
    <main
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        overflowY: 'auto',
        backgroundColor: palette.ground,
        padding: `${below('top', space.lg)} ${space.xl}px ${below('bottom', space.xxl)}`,
        display: 'flex',
        flexDirection: 'column',
        gap: space.xl,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: space.md }}>
        {leading}
        <h1 data-testid="tab-title" style={{ ...type.title, color: palette.ink }}>
          {title}
        </h1>
      </div>
      {children}
    </main>
  )
}
