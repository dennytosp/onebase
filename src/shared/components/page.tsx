import { type ReactNode, useEffect, useRef } from 'react'
import { onReselect } from '../stage/reselect'
import { below, palette, space } from '../theme/tokens'
import { Stamp } from './stamp'

type PageProps = {
  title: string
  /** Beside the title: a count, an action. */
  aside?: ReactNode
  children: ReactNode
  /** Scrolls only when its content is taller than the window. */
  scroll?: boolean
  testId?: string
  /** The tab this page is the root of: pressing that tab again brings the page back to its top. */
  tab?: string
}

/**
 * A tab's page on the sky: its name stamped at the top, its content below, room left for the
 * system's tab bar. The ground runs under the status bar and past both ends of a bounce.
 */
export function Page({ title, aside, children, scroll = true, testId, tab }: PageProps) {
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!tab) return
    return onReselect((pressed) => {
      const node = main.current
      if (pressed !== tab || !node) return
      if (typeof node.scrollTo === 'function') node.scrollTo({ top: 0, behavior: 'smooth' })
      else node.scrollTop = 0
    })
  }, [tab])
  return (
    <main
      ref={main}
      data-testid={testId}
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        overflowY: scroll ? 'auto' : 'hidden',
        // Pages scroll one way only: anything wider (an open sheet, a long word) never pans the page.
        overflowX: 'hidden',
        // The ground is the page: a bar running over the chips and cards reads as a fault, not a guide.
        scrollbarWidth: 'none',
        backgroundColor: palette.ground,
        padding: `${below('top', space.md)} ${space.lg}px ${below('bottom', 96)}`,
        display: 'flex',
        flexDirection: 'column',
        gap: space.lg,
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: space.md,
          minHeight: 48,
          flexShrink: 0,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <Stamp as="h1" size="title" testId="page-title">
            {title}
          </Stamp>
        </div>
        {aside}
      </header>
      {/* A scrolling column must not squeeze what it holds: it grows to fill, and never shrinks. */}
      <div
        style={{
          flex: '1 0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: space.lg,
          minWidth: 0,
          width: '100%',
        }}
      >
        {children}
      </div>
    </main>
  )
}
