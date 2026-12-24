/** The rules of guard.ts that read a file. Each returns what is wrong with it. */
import { basename, dirname, join } from 'node:path'

type Exists = (path: string) => boolean

/** The endings One picks a file by. */
const PLATFORM = /\.(web|native|ios|android|desktop|macos|linux|windows)(?=\.tsx?$)/

function importsOf(source: string) {
  return [...source.matchAll(/from '([^']+)'/g)].map((match) => match[1] ?? '')
}

/** Core and every feature stay inside their own folder. */
export function checkIsland(path: string, source: string) {
  const island = path.match(/^src\/(?:core|features\/[^/]+)(?=\/)/)?.[0]
  if (!island) return []
  const core = island === 'src/core'
  const depth = path.split('/').length - island.split('/').length - 1
  return importsOf(source).flatMap((specifier) => {
    const climbs = specifier.split('/').filter((part) => part === '..').length
    if (core && specifier.startsWith('#'))
      return [`core imports ${specifier}; it must not know the app`]
    if (climbs > depth)
      return [`${specifier} leaves ${island}; ${core ? 'core must not' : 'use #core'}`]
    if (specifier === '#home') return ['features must not import the home screen']
    return []
  })
}

export function checkPure(path: string, source: string) {
  if (!/^src\/features\/[^/]+\/lib\//.test(path)) return []
  return importsOf(source)
    .filter((specifier) => specifier !== '#math' && !specifier.startsWith('.'))
    .map((specifier) => `lib/ imports ${specifier}; keep it pure, or move it to hooks/`)
}

/** `EncoreScreen.tsx` draws, `useEncoreScreen.ts` beside it decides. */
export function checkScreen(path: string, source: string, exists: Exists) {
  const name = basename(path).match(/^([A-Z]\w*Screen)(?:\.\w+)?\.tsx$/)?.[1]
  if (!name || path.startsWith('src/core/')) return []
  const hook = `use${name}`
  const found: string[] = []
  if (!exists(join(dirname(path), `${hook}.ts`))) found.push(`has no ${hook}.ts beside it`)
  const called = [...source.matchAll(/\b(use[A-Z]\w*)\s*(?:<[^>]*>)?\(/g)].map((match) => match[1])
  for (const other of new Set(called)) {
    if (other !== hook) found.push(`calls ${other}(); move it into ${hook}.ts`)
  }
  if (!called.includes(hook)) found.push(`does not call ${hook}()`)
  return found
}

/** Everything else asks core, so a new platform is added in one folder. */
export function checkHost(path: string, source: string) {
  if (!path.startsWith('src/') || path.startsWith('src/core/platform/')) return []
  if (PLATFORM.test(path)) return []
  const found: string[] = []
  if (source.includes('ONE_PLATFORM')) found.push('asks for the platform')
  if (/import \{[^}]*\bOne\b[^}]*\} from 'one'/.test(source))
    found.push('uses a service of the device')
  for (const specifier of importsOf(source)) {
    if (/^one\/(ios|android|macos|desktop)$/.test(specifier)) found.push(`imports ${specifier}`)
  }
  return found.map((what) => `${what}; do it in src/core/platform or in a file such as Bar.ios.tsx`)
}

export function checkVariant(path: string, exists: Exists) {
  if (!PLATFORM.test(path)) return []
  const shared = path.replace(PLATFORM, '')
  // A drawing of one platform may stand in for a module without JSX, and the other way round.
  if ([shared, shared.replace(/\.tsx$/, '.ts'), shared.replace(/\.ts$/, '.tsx')].some(exists))
    return []
  return [`has no ${basename(shared)} beside it for the other platforms`]
}
