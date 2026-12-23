/** How a page lies over the screen it grows out of, which has to stay visible behind it. */
export const pageOver =
  process.env.ONE_PLATFORM === 'macos'
    ? ({ presentation: 'card', animation: 'none' } as const)
    : ({ presentation: 'transparentModal', animation: 'none' } as const)
