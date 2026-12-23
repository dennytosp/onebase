import { describe, expect, test } from 'bun:test'
import { checkHost, checkIsland, checkPure, checkScreen, checkVariant } from '../../scripts/rules'

const there = () => true
const missing = () => false

describe('guard', () => {
  test('a screen calls its own hook and no other', () => {
    const path = 'src/features/tide/TideScreen.tsx'
    expect(checkScreen(path, 'const tide = useTideScreen()', there)).toEqual([])
    expect(checkScreen(path, 'const tide = useTideScreen()', missing)).toHaveLength(1)
    expect(checkScreen(path, 'useTideScreen(); useState<string>()', there)).toEqual([
      'calls useState(); move it into useTideScreen.ts',
    ])
    expect(checkScreen(path, 'return null', there)).toEqual(['does not call useTideScreen()'])
  })

  test('the parts of a screen and the Screen of core may call what they need', () => {
    expect(checkScreen('src/features/tide/components/Wave.tsx', 'useValue(0)', missing)).toEqual([])
    expect(checkScreen('src/core/ui/Screen.tsx', 'useValue(0)', missing)).toEqual([])
  })

  test('only the platform folder and platform files know where they run', () => {
    const haptics = "import { One } from 'one'"
    expect(checkHost('src/core/ui/Icon.tsx', haptics)).toHaveLength(1)
    expect(checkHost('src/core/platform/haptics.ts', haptics)).toEqual([])
    expect(checkHost('src/features/tide/components/Bar.ios.tsx', haptics)).toEqual([])
    expect(checkHost('src/home/HomeScreen.tsx', "process.env.ONE_PLATFORM === 'web'")).toHaveLength(
      1,
    )
    // The types of One are not the device.
    expect(checkHost('src/core/ui/Icon.tsx', 'style?: One.CSSProperties')).toEqual([])
  })

  test('a platform file needs one for the other platforms', () => {
    const bar = 'src/features/tide/components/Bar.macos.tsx'
    expect(checkVariant(bar, there)).toEqual([])
    expect(checkVariant(bar, missing)).toHaveLength(1)
    expect(checkVariant('src/core/ui/Icon.tsx', missing)).toEqual([])
  })

  test('nobody climbs out of an island', () => {
    const hook = 'src/features/tide/hooks/useTide.ts'
    expect(checkIsland(hook, "import { a } from '../data'")).toEqual([])
    expect(checkIsland(hook, "import { a } from '../../encore/data'")).toHaveLength(1)
    expect(checkIsland('src/core/ui/Icon.tsx', "import { a } from '../theme/type'")).toEqual([])
    expect(checkIsland('src/core/ui/Icon.tsx', "import { a } from '../../brand'")).toHaveLength(1)
    expect(checkIsland('src/core/ui/Icon.tsx', "import { a } from '#brand'")).toHaveLength(1)
  })

  test('lib stays pure', () => {
    expect(checkPure('src/features/tide/lib/wave.ts', "import { mix } from '#math'")).toEqual([])
    expect(checkPure('src/features/tide/lib/wave.ts', "import { x } from 'one/ui'")).toHaveLength(1)
  })
})
