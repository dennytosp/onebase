import { Stack, usePathname } from 'one'
import { useEffect, useState } from 'react'
import { holdLaunch, pageOver, releaseLaunch } from '#core'
import { features } from '#features'

holdLaunch()

export default function RootLayout() {
  const [first] = useState(usePathname())
  useEffect(() => {
    // Home lets go of the launch screen itself, once its splash has been drawn.
    if (first !== '/') requestAnimationFrame(releaseLaunch)
  }, [first])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {features.map(({ slug }) => (
        <Stack.Screen key={slug} name={slug} options={pageOver} />
      ))}
    </Stack>
  )
}
