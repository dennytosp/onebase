import { stored } from './stored'

/** The works this person bagged, newest first. */
export const bag = stored<string[]>('kraft.bag', [])

export function toggleBagged(id: string) {
  let added = false
  bag.set((ids) => {
    added = !ids.includes(id)
    return added ? [id, ...ids] : ids.filter((other) => other !== id)
  })
  return added
}

/** The drops this person asked to be reminded of. */
export const reminders = stored<string[]>('kraft.reminders', [])

export function toggleReminder(id: string) {
  let on = false
  reminders.set((ids) => {
    on = !ids.includes(id)
    return on ? [...ids, id] : ids.filter((other) => other !== id)
  })
  return on
}

/** What the person chose in the welcome, kept apart from the account until they sign in. */
export const interests = stored<string[]>('kraft.interests', [])
