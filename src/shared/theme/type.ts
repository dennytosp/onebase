const base = {
  fontFamily: 'system-ui',
  margin: 0,
  textSizeAdjust: 'none',
} satisfies One.CSSProperties

/**
 * Text styles, close to the iOS scale. Spread one, then override only color. Like the palette, this is
 * a starting point: an app sets its own faces and sizes from its reference.
 */
export const type = {
  title: { ...base, fontSize: 28, lineHeight: '34px', fontWeight: 700, letterSpacing: -0.4 },
  heading: { ...base, fontSize: 20, lineHeight: '25px', fontWeight: 600, letterSpacing: -0.2 },
  body: { ...base, fontSize: 17, lineHeight: '22px', fontWeight: 400 },
  label: { ...base, fontSize: 15, lineHeight: '20px', fontWeight: 600 },
  caption: { ...base, fontSize: 13, lineHeight: '18px', fontWeight: 400 },
} satisfies Record<string, One.CSSProperties>
