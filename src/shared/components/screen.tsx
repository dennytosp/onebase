import type { ReactNode } from 'react'
import { Arrival } from '../arrival/arrival'
import type { Box } from '../arrival/geometry'
import { palette } from '../theme/tokens'

type ScreenProps = {
  children: ReactNode
  background?: string
  style?: One.CSSProperties
  /** The frame that shows the picture of the card, so that the page can grow out of it. */
  hero?: Box
}

/**
 * The root of every screen: one viewport, clipped, no page scroll. It is laid over whatever is
 * there, because on the web and on a desktop a page is drawn after the screen it came from.
 */
export function Screen({ children, background = palette.ink, style, hero }: ScreenProps) {
  return (
    <main
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        color: palette.white,
        fontFamily: 'system-ui',
        colorScheme: 'dark',
        ...style,
      }}
    >
      <Arrival background={background} hero={hero}>
        {children}
      </Arrival>
    </main>
  )
}
