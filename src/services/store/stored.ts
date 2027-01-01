import { useEffect, useState } from 'react'
import { readText, writeText } from '../platform/storage'

export type Stored<T> = {
  get: () => T
  set: (next: T | ((now: T) => T)) => void
  subscribe: (listener: () => void) => () => void
}

/**
 * Watches a stored value from a screen. A named hook, not a `.use()` method: the React compiler
 * reads `x.use()` as React's `use`, which may be called conditionally, and reorders the hooks.
 */
export function useStored<T>(store: Stored<T>): T {
  // The value itself is the state, so the compiler sees it change; a counter beside a get() would
  // be memoized away.
  const [now, setNow] = useState<{ value: T }>({ value: store.get() })
  useEffect(() => {
    setNow({ value: store.get() })
    return store.subscribe(() => setNow({ value: store.get() }))
  }, [store])
  return now.value
}

/**
 * One value kept on the device under `key`, read once, written on every change, and watched by any
 * screen that calls `useStored()`. Everything kraft knows about its person lives in a few of these: no server.
 */
export function stored<T>(key: string, initial: T): Stored<T> {
  let value = parse(readText(key), initial)
  const listeners = new Set<() => void>()
  const get = () => value
  const set = (next: T | ((now: T) => T)) => {
    value = typeof next === 'function' ? (next as (now: T) => T)(value) : next
    writeText(key, value === initial ? null : JSON.stringify(value))
    for (const listener of listeners) listener()
  }
  return {
    get,
    set,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

function parse<T>(text: string | null, fallback: T): T {
  if (!text) return fallback
  try {
    return JSON.parse(text) as T
  } catch {
    return fallback
  }
}
