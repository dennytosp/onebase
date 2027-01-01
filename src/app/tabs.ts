import type { IconName } from '#shared'

/** The five tabs, in the order of the bar. `route` is the file in routes/(tabs). */
export const TABS = [
  { route: 'index', title: 'Gallery', icon: 'grid' },
  { route: 'drops', title: 'Drops', icon: 'ticket' },
  { route: 'nearby', title: 'Nearby', icon: 'radar' },
  { route: 'chat', title: 'Chat', icon: 'chat' },
  { route: 'bag', title: 'Bag', icon: 'bag' },
] as const satisfies readonly { route: string; title: string; icon: IconName }[]
