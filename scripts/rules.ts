/** The rules of guard.ts that read a file. Each returns what is wrong with it. */
import { basename, dirname, join } from 'node:path'

type Exists = (path: string) => boolean

/** The endings One picks a file by. */
const PLATFORM = /\.(web|native|ios|android|desktop|macos|linux|windows)(?=\.tsx?$)/

function importsOf(source: string) {
  return [...source.matchAll(/from '([^']+)'/g)].map((match) => match[1] ?? '')
}

/** The aliases each island may import, besides One and its own folder. */
const REACH: Record<string, readonly string[]> = {
  services: [],
  shared: ['#services', '#math'],
  features: ['#shared', '#services', '#math'],
  // Home shows the other features: it alone reads their catalog, and wears the brand.
  home: ['#shared', '#services', '#math', '#catalog', '#brand'],
}

/** Services, shared and every feature stay inside their own folder. */
export function checkIsland(path: string, source: string) {
  const match = path.match(/^src\/(services|shared|features\/([^/]+))(?=\/)/)
  if (!match) return []
  const island = match[0]
  const kind = match[2] === 'home' ? 'home' : match[2] ? 'features' : (match[1] ?? '')
  const reach = REACH[kind] ?? []
  const depth = path.split('/').length - island.split('/').length - 1
  return importsOf(source).flatMap((specifier) => {
    const climbs = specifier.split('/').filter((part) => part === '..').length
    if (specifier.startsWith('#') && !reach.includes(specifier))
      return [`${kind} imports ${specifier}; it may import ${reach.join(', ') || 'no alias'}`]
    if (climbs > depth)
      return [`${specifier} leaves ${island}; import ${reach[0] ?? 'nothing outside it'} instead`]
    return []
  })
}

export function checkPure(path: string, source: string) {
  if (!/^src\/features\/[^/]+\/lib\//.test(path)) return []
  return importsOf(source)
    .filter((specifier) => specifier !== '#math' && !specifier.startsWith('.'))
    .map((specifier) => `lib/ imports ${specifier}; keep it pure, or move it to hooks/`)
}

/** `act-card` from `ActCard`, `use-encore-screen` from `useEncoreScreen`. */
export function kebab(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

/** The file without its folder, its platform and its extension. */
function stemOf(path: string) {
  return basename(path)
    .replace(PLATFORM, '')
    .replace(/\.tsx?$/, '')
}

/** `encore-screen.tsx` draws, `use-encore-screen.ts` beside it decides. */
export function checkScreen(path: string, source: string, exists: Exists) {
  if (!/\.tsx$/.test(path) || path.startsWith('src/shared/')) return []
  const stem = stemOf(path)
  if (!stem.endsWith('-screen')) return []
  const file = `use-${stem}`
  const hook = `use${stem.replace(/(^|-)([a-z0-9])/g, (_, __, letter: string) => letter.toUpperCase())}`
  const found: string[] = []
  if (!exists(join(dirname(path), `${file}.ts`))) found.push(`has no ${file}.ts beside it`)
  const called = [...source.matchAll(/\b(use[A-Z]\w*)\s*(?:<[^>]*>)?\(/g)].map((match) => match[1])
  for (const other of new Set(called)) {
    if (other !== hook) found.push(`calls ${other}(); move it into ${file}.ts`)
  }
  if (!called.includes(hook)) found.push(`does not call ${hook}()`)
  return found
}

/** Files are kebab-case and named after what they export: `ActCard` lives in `act-card.tsx`. */
export function checkName(path: string, source: string) {
  const stem = stemOf(path)
  if (stem !== kebab(stem)) return [`name it ${kebab(stem)}, in kebab-case`]
  const component = /\.tsx$/.test(path) && stem !== 'index'
  const hook = /^use-/.test(stem)
  if (!path.startsWith('src/') || !(component || hook)) return []
  const exported = [...source.matchAll(/^export (?:function|const) (\w+)/gm)].map(
    (match) => match[1] ?? '',
  )
  if (exported.some((name) => kebab(name) === stem)) return []
  return [`exports no ${hook ? 'hook' : 'component'} named after the file`]
}

/** Everything else asks services, so a new platform is added in one folder. */
export function checkHost(path: string, source: string) {
  if (!path.startsWith('src/') || path.startsWith('src/services/platform/')) return []
  if (PLATFORM.test(path)) return []
  const found: string[] = []
  if (source.includes('ONE_PLATFORM')) found.push('asks for the platform')
  if (/import \{[^}]*\bOne\b[^}]*\} from 'one'/.test(source))
    found.push('uses a service of the device')
  for (const specifier of importsOf(source)) {
    if (/^one\/(ios|android|macos|desktop)$/.test(specifier)) found.push(`imports ${specifier}`)
  }
  return found.map(
    (what) => `${what}; do it in src/services/platform or in a file such as bar.ios.tsx`,
  )
}

export function checkVariant(path: string, exists: Exists) {
  if (!PLATFORM.test(path)) return []
  const shared = path.replace(PLATFORM, '')
  // A drawing of one platform may stand in for a module without JSX, and the other way round.
  if ([shared, shared.replace(/\.tsx$/, '.ts'), shared.replace(/\.ts$/, '.tsx')].some(exists))
    return []
  return [`has no ${basename(shared)} beside it for the other platforms`]
}
