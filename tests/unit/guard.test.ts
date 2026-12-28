import { describe, expect, test } from 'bun:test'
import {
  checkHost,
  checkIsland,
  checkName,
  checkPure,
  checkScreen,
  checkVariant,
  kebab,
} from '../../scripts/rules'

const there = () => true
const missing = () => false

describe('guard', () => {
  test('a screen calls its own hook and no other', () => {
    const path = 'src/features/tide/tide-screen.tsx'
    expect(checkScreen(path, 'const tide = useTideScreen()', there)).toEqual([])
    expect(checkScreen(path, 'const tide = useTideScreen()', missing)).toHaveLength(1)
    expect(checkScreen(path, 'useTideScreen(); useState<string>()', there)).toEqual([
      'calls useState(); move it into use-tide-screen.ts',
    ])
    expect(checkScreen(path, 'return null', there)).toEqual(['does not call useTideScreen()'])
  })

  test('the parts of a screen and the Screen of shared may call what they need', () => {
    expect(checkScreen('src/features/tide/components/wave.tsx', 'useValue(0)', missing)).toEqual([])
    expect(checkScreen('src/shared/components/screen.tsx', 'useValue(0)', missing)).toEqual([])
  })

  test('only the platform folder and platform files know where they run', () => {
    const haptics = "import { One } from 'one'"
    expect(checkHost('src/shared/components/icon.tsx', haptics)).toHaveLength(1)
    expect(checkHost('src/services/platform/haptics.ts', haptics)).toEqual([])
    expect(checkHost('src/features/tide/components/bar.ios.tsx', haptics)).toEqual([])
    expect(
      checkHost('src/features/home/home-screen.tsx', "process.env.ONE_PLATFORM === 'web'"),
    ).toHaveLength(1)
    // The types of One are not the device.
    expect(checkHost('src/shared/components/icon.tsx', 'style?: One.CSSProperties')).toEqual([])
  })

  test('a platform file needs one for the other platforms', () => {
    const bar = 'src/features/tide/components/bar.macos.tsx'
    expect(checkVariant(bar, there)).toEqual([])
    expect(checkVariant(bar, missing)).toHaveLength(1)
    expect(checkVariant('src/shared/components/icon.tsx', missing)).toEqual([])
  })

  test('nobody climbs out of an island', () => {
    const hook = 'src/features/tide/hooks/use-tide.ts'
    expect(checkIsland(hook, "import { a } from '../data'")).toEqual([])
    expect(checkIsland(hook, "import { a } from '../../other/data'")).toHaveLength(1)
    expect(
      checkIsland('src/shared/components/icon.tsx', "import { a } from '../theme/type'"),
    ).toEqual([])
    expect(
      checkIsland('src/shared/components/icon.tsx', "import { a } from '../../brand'"),
    ).toHaveLength(1)
    expect(
      checkIsland('src/shared/components/icon.tsx', "import { a } from '#brand'"),
    ).toHaveLength(1)
  })

  test('each island reaches only the aliases it is given', () => {
    const feature = 'src/features/tide/use-tide-screen.ts'
    expect(checkIsland(feature, "import { a } from '#shared'")).toEqual([])
    expect(checkIsland(feature, "import { a } from '#services'")).toEqual([])
    expect(checkIsland(feature, "import { a } from '#home'")).toHaveLength(1)
    expect(checkIsland(feature, "import { a } from '#brand'")).toHaveLength(1)
    expect(checkIsland('src/features/home/home-screen.tsx', "import { a } from '#brand'")).toEqual(
      [],
    )
    expect(checkIsland('src/shared/components/icon.tsx', "import { a } from '#services'")).toEqual(
      [],
    )
    expect(
      checkIsland('src/services/platform/haptics.ts', "import { a } from '#shared'"),
    ).toHaveLength(1)
  })

  test('a file is kebab-case and named after what it exports', () => {
    expect(kebab('ActCard')).toBe('act-card')
    expect(kebab('useTideScreen')).toBe('use-tide-screen')
    const card = 'src/features/tide/components/wave-card.tsx'
    expect(checkName(card, 'export function WaveCard() {}')).toEqual([])
    expect(checkName(card, 'export const WaveCard = memo(function WaveCard() {})')).toEqual([])
    expect(checkName(card, 'export function Wave() {}')).toHaveLength(1)
    expect(
      checkName('src/features/tide/components/WaveCard.tsx', 'export function WaveCard() {}'),
    ).toHaveLength(1)
    expect(
      checkName('src/features/tide/hooks/use-tide.ts', 'export function useTide() {}'),
    ).toEqual([])
    expect(
      checkName('src/features/tide/components/bar.macos.tsx', 'export function Bar() {}'),
    ).toEqual([])
    expect(checkName('src/features/tide/lib/wave.ts', 'export const crest = 1')).toEqual([])
  })

  test('lib stays pure', () => {
    expect(checkPure('src/features/tide/lib/wave.ts', "import { mix } from '#math'")).toEqual([])
    expect(checkPure('src/features/tide/lib/wave.ts', "import { x } from 'one/ui'")).toHaveLength(1)
  })
})
