import { One } from 'one'

/** The device's small key-value store: synchronous, so the saved value is there on the first frame. */
export function readText(key: string) {
  return One.Storage.getItem(key)
}

export function writeText(key: string, value: string | null) {
  if (value === null) One.Storage.removeItem(key)
  else One.Storage.setItem(key, value)
}
