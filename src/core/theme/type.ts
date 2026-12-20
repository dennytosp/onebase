const base = {
  fontFamily: 'system-ui',
  margin: 0,
  textSizeAdjust: 'none',
} satisfies One.CSSProperties

/** Text styles. Spread one, then override only color. */
export const type = {
  display: { ...base, fontSize: 44, lineHeight: '46px', fontWeight: 800, letterSpacing: -1.6 },
  title: { ...base, fontSize: 28, lineHeight: '32px', fontWeight: 700, letterSpacing: -0.6 },
  heading: { ...base, fontSize: 20, lineHeight: '25px', fontWeight: 600, letterSpacing: -0.3 },
  body: { ...base, fontSize: 15, lineHeight: '21px', fontWeight: 400 },
  label: { ...base, fontSize: 14, lineHeight: '18px', fontWeight: 600 },
  caption: { ...base, fontSize: 12, lineHeight: '16px', fontWeight: 500 },
  micro: { ...base, fontSize: 10, lineHeight: '13px', fontWeight: 600 },
} satisfies Record<string, One.CSSProperties>
