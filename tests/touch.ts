import type { test } from 'one/test'

/** For a test that drags. A browser has no finger to do it with, so `test:web` leaves it out. */
export const touch = { targets: ['headless', 'ios'] } satisfies Parameters<typeof test>[2]
