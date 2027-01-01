import { palette, radius, type } from '#shared'

/** A small typed tag that tells a club from a person. */
export function ClubTag() {
  return (
    <span
      style={{
        ...type.caption,
        flexShrink: 0,
        color: palette.ink,
        border: `1px solid ${palette.ink}`,
        borderRadius: radius.sm,
        padding: '0 4px',
        letterSpacing: 1,
      }}
    >
      CLUB
    </span>
  )
}
