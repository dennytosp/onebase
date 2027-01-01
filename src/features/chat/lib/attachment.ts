/** A shared work travels as a line of text the store already knows how to keep: `[work:<id>]`. */
const pattern = /^\[work:([A-Za-z0-9._-]+)\]$/

/** The work a line shares, or null when it is words. */
export function attachmentOf(text: string): string | null {
  const match = pattern.exec(text.trim())
  return match?.[1] ?? null
}

/** The line that shares a work. */
export function attachmentText(workId: string): string {
  return `[work:${workId}]`
}

/** What the list shows for a line: the words, or which work was sent. Mine starts with "You: ". */
export function previewOf(
  line: { from: 'me' | 'them'; text: string },
  titleOf: (workId: string) => string | undefined,
): string {
  const workId = attachmentOf(line.text)
  const title = workId ? titleOf(workId) : undefined
  const body = workId ? (title ? `Sent a work: ${title}` : 'Sent a work') : line.text
  return line.from === 'me' ? `You: ${body}` : body
}
