const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const

/** The day a drop opens, as a till prints it: "SAT 02.01". Drops open at UTC midnight. */
export function dayOf(opens: number) {
  const date = new Date(opens)
  const pad = (value: number) => `${value}`.padStart(2, '0')
  return `${weekdays[date.getUTCDay()]} ${pad(date.getUTCDate())}.${pad(date.getUTCMonth() + 1)}`
}
