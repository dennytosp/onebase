import { Stack, usePathname } from 'one'
import { useEffect, useState } from 'react'
import { features } from '#features'
import { holdLaunch, releaseLaunch } from '#home'

holdLaunch()

/** Home stays visible behind a feature while it grows out of its card. */
const over = { presentation: 'transparentModal', animation: 'none' } as const

export default function RootLayout() {
  const [first] = useState(usePathname())
  useEffect(() => {
    // Home lets go of the launch screen itself, once its splash has been drawn.
    if (first !== '/') requestAnimationFrame(releaseLaunch)
  }, [first])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {features.map(({ slug }) => (
        <Stack.Screen key={slug} name={slug} options={over} />
      ))}
    </Stack>
  )
}
