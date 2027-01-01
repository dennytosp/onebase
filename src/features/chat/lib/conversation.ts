/** The shape of a line in '#services', restated so this file stays pure. */
export type Message = { id: string; from: 'me' | 'them'; text: string; at: number }

/** Lines further apart than this start a new group, with its own stamp of the time. */
const pause = 15 * 60_000

export type Group = {
  key: string
  from: Message['from']
  /** The time typed above the group, or null when it follows the last one closely. */
  stamp: string | null
  lines: Message[]
}

/** Their lines from the library and mine from the device, in the order they were written. */
export function merge(theirs: readonly Message[], mine: readonly Message[]): Message[] {
  return [...theirs, ...mine].sort((a, b) => a.at - b.at)
}

export function lastOf(lines: readonly Message[]): Message | undefined {
  return lines.reduce<Message | undefined>(
    (last, line) => (!last || line.at >= last.at ? line : last),
    undefined,
  )
}

/** Unread while the newest line from the other side came after the thread was last opened. */
export function isUnread(lines: readonly Message[], seenAt: number | undefined): boolean {
  const theirs = lines.filter((line) => line.from === 'them')
  const last = lastOf(theirs)
  return last !== undefined && last.at > (seenAt ?? 0)
}

/** Consecutive lines of one side, close in time, read as one group. */
export function groupLines(lines: readonly Message[], now: number): Group[] {
  const groups: Group[] = []
  let previous: Message | undefined
  for (const line of lines) {
    const gap = previous ? line.at - previous.at : Number.POSITIVE_INFINITY
    const current = groups[groups.length - 1]
    if (current && previous && previous.from === line.from && gap < pause) {
      current.lines.push(line)
    } else {
      groups.push({
        key: `${line.from}-${line.id}-${line.at}`,
        from: line.from,
        stamp: gap < pause ? null : dayAndTime(line.at, now),
        lines: [line],
      })
    }
    previous = line
  }
  return groups
}

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

function pad(value: number) {
  return value < 10 ? `0${value}` : `${value}`
}

export function clock(at: number): string {
  const date = new Date(at)
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function sameDay(a: number, b: number) {
  return new Date(a).toDateString() === new Date(b).toDateString()
}

function day(at: number) {
  const date = new Date(at)
  return `${date.getDate()} ${months[date.getMonth()] ?? ''}`
}

/** For the list: the time today, then the same words the thread uses. */
export function when(at: number, now: number): string {
  if (sameDay(at, now)) return clock(at)
  if (sameDay(at, now - 86_400_000)) return 'YESTERDAY'
  return day(at)
}

/** Between groups: the day and the time, like a till prints them. */
export function dayAndTime(at: number, now: number): string {
  if (sameDay(at, now)) return `TODAY · ${clock(at)}`
  if (sameDay(at, now - 86_400_000)) return `YESTERDAY · ${clock(at)}`
  return `${day(at)} · ${clock(at)}`
}

/** "Ink & Paper Club" stamps as "IP". */
export function initials(title: string): string {
  const words = title.split(/[^A-Za-z0-9]+/).filter((word) => word && word.toLowerCase() !== 'club')
  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}
