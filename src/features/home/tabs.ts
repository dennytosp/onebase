import type { IconName } from '#shared'

/** The tabs of the base, in order. An app renames, adds or removes them here. */
export const TABS = [
  { route: 'index', title: 'Home', icon: 'home' },
  { route: 'explore', title: 'Explore', icon: 'search' },
  { route: 'settings', title: 'Settings', icon: 'sliders' },
] as const satisfies readonly { route: string; title: string; icon: IconName }[]

export type Tab = (typeof TABS)[number]
