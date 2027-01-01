import { palette, type } from '#shared'

/** Honest about the link: until a real one plugs in, the people here are played back. */
export function DemoCaption() {
  return (
    <p
      style={{ ...type.caption, color: palette.muted, textAlign: 'center' }}
      data-testid="nearby-demo"
    >
      DEMO LINK — PEERS ARE SIMULATED
    </p>
  )
}
