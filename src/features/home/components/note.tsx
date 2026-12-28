import { palette, type } from '#shared'

type NoteProps = { text: string }

/** A line of plain text, where an app puts its first content. */
export function Note({ text }: NoteProps) {
  return <p style={{ ...type.body, color: palette.muted }}>{text}</p>
}
