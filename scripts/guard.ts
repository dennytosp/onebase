/**
 * Rules a linter cannot express. Run with `bun run guard`; CI runs it too.
 *
 * 1. No source file is longer than 250 lines.
 * 2. A feature imports only from #core, One and its own folder.
 * 3. #core never imports a feature.
 * 4. Springs come from src/core/motion/springs.ts.
 * 5. lib/ is pure: it imports #math and its own folder, so unit tests need no host.
 * 6. Artwork stays under 400 KB per file.
 */
import { Glob } from 'bun'

const MAX_LINES = 250
const MAX_ART_BYTES = 400 * 1024
const problems: string[] = []

const report = (file: string, message: string) => problems.push(`${file}: ${message}`)

async function eachFile(pattern: string, visit: (path: string) => Promise<void>) {
  for await (const path of new Glob(pattern).scan('.')) {
    if (path.includes('node_modules')) continue
    await visit(path)
  }
}

function importsOf(source: string) {
  return [...source.matchAll(/from '([^']+)'/g)].map((match) => match[1] ?? '')
}

function checkImports(path: string, source: string) {
  checkPure(path, source)
  const feature = path.match(/^src\/features\/([^/]+)\//)?.[1]
  for (const specifier of importsOf(source)) {
    if (path.startsWith('src/core/') && specifier.startsWith('#')) {
      report(path, `core imports ${specifier}; core must not know the app`)
    }
    if (!feature) continue
    const depth = path.split('/').length - 4
    const climbs = specifier.split('/').filter((part) => part === '..').length
    if (climbs > depth) report(path, `${specifier} leaves the ${feature} folder; use #core`)
    if (specifier === '#home') report(path, 'features must not import the home screen')
  }
}

function checkPure(path: string, source: string) {
  if (!/^src\/features\/[^/]+\/lib\//.test(path)) return
  for (const specifier of importsOf(source)) {
    if (specifier === '#math' || specifier.startsWith('.')) continue
    report(path, `lib/ imports ${specifier}; keep it pure, or move it to canvas/ or hooks/`)
  }
}

async function checkSource(path: string) {
  const source = await Bun.file(path).text()
  const lines = source.trimEnd().split('\n').length
  if (lines > MAX_LINES) report(path, `${lines} lines, the limit is ${MAX_LINES}; split it`)
  if (path.startsWith('src/features/') && /Values\.spring\(/.test(source)) {
    report(path, 'use springTo() from #core instead of Values.spring()')
  }
  checkImports(path, source)
}

await eachFile('{src,routes,tests,scripts}/**/*.{ts,tsx}', checkSource)
await eachFile('public/**/*.{webp,png,jpg}', async (path) => {
  const { size } = Bun.file(path)
  if (size > MAX_ART_BYTES) report(path, `${Math.round(size / 1024)} KB, the limit is 400 KB`)
})

if (problems.length > 0) {
  console.error(problems.join('\n'))
  console.error(`\nguard: ${problems.length} problem(s)`)
  process.exit(1)
}
console.log('guard: ok')
