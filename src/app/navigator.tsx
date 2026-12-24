import { Stack, usePathname } from 'one'
import { useEffect, useState } from 'react'
import { brand } from '#brand'
import { features } from '#catalog'
import { holdLaunch, pageOver, releaseLaunch } from '#services'

holdLaunch()

/** The home screen with the features over it. The root layout of every platform draws this. */
export function Navigator() {
  const [first] = useState(usePathname())
  useEffect(() => {
    // Home lets go of the launch screen itself, once its splash has been drawn.
    if (first !== '/') requestAnimationFrame(releaseLaunch)
  }, [first])

  return (
    <Stack screenOptions={{ headerShown: false, title: brand.name }}>
      {features.map(({ slug, title }) => (
        <Stack.Screen key={slug} name={slug} options={{ ...pageOver, title }} />
      ))}
    </Stack>
  )
}
