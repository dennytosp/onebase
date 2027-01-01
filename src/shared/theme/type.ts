const base = { margin: 0, textSizeAdjust: 'none' } satisfies One.CSSProperties

/** Stamped: condensed, upper case, set tight. Big words only. */
const stamp = { ...base, fontFamily: 'Anton', textTransform: 'uppercase', fontWeight: 400 } as const
/** Typed on the till: labels, prices, handles, counts. */
const till = { ...base, fontFamily: 'Space Mono' } as const
/** What people write, read at length: chat and descriptions. */
const read = { ...base, fontFamily: 'system-ui' } as const

export const type = {
  /** A word that fills the width: the splash, a countdown, a screen's name. */
  poster: { ...stamp, fontSize: 64, lineHeight: '58px', letterSpacing: 0.5 },
  title: { ...stamp, fontSize: 40, lineHeight: '40px', letterSpacing: 0.4 },
  heading: { ...stamp, fontSize: 24, lineHeight: '26px', letterSpacing: 0.3 },
  /** Receipt lines and buttons. */
  label: {
    ...till,
    fontSize: 13,
    lineHeight: '18px',
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  mono: { ...till, fontSize: 14, lineHeight: '20px', fontWeight: 400 },
  caption: { ...till, fontSize: 11, lineHeight: '15px', fontWeight: 400, letterSpacing: 0.6 },
  body: { ...read, fontSize: 16, lineHeight: '22px', fontWeight: 400 },
  bodyStrong: { ...read, fontSize: 16, lineHeight: '22px', fontWeight: 600 },
} satisfies Record<string, One.CSSProperties>
