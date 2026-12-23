/**
 * Rules a linter cannot express. Run with `bun run guard`; CI runs it too.
 *
 * 1. No source file is longer than 250 lines.
 * 2. A feature imports only from #core, One and its own folder.
 * 3. #core never imports a feature, the home screen or the brand.
 * 4. A screen calls one hook, use<Name>Screen from the file beside it, and nothing else.
 * 5. Only src/core/platform and files such as Bar.macos.tsx know which platform they run on.
 * 6. Such a file stands beside a Bar.tsx for all the other platforms.
 * 7. Springs come from src/core/motion/springs.ts.
 * 8. lib/ is pure: it imports #math and its own folder, so unit tests need no host.
 * 9. Artwork stays under 400 KB per file.
 */
import { existsSync } from 'node:fs'
import { Glob } from 'bun'
import { checkHost, checkIsland, checkPure, checkScreen, checkVariant } from './rules'

const MAX_LINES = 250
const MAX_ART_BYTES = 400 * 1024
const problems: string[] = []

async function eachFile(pattern: string, visit: (path: string) => Promise<string[]>) {
  for await (const path of new Glob(pattern).scan('.')) {
    if (path.includes('node_modules')) continue
    for (const message of await visit(path)) problems.push(`${path}: ${message}`)
  }
}

await eachFile('{src,routes,tests,scripts}/**/*.{ts,tsx}', async (path) => {
  const source = await Bun.file(path).text()
  const lines = source.trimEnd().split('\n').length
  const found = [
    ...checkIsland(path, source),
    ...checkPure(path, source),
    ...checkScreen(path, source, existsSync),
    ...checkHost(path, source),
    ...checkVariant(path, existsSync),
  ]
  if (lines > MAX_LINES) found.push(`${lines} lines, the limit is ${MAX_LINES}; split it`)
  if (path.startsWith('src/features/') && /Values\.spring\(/.test(source)) {
    found.push('use springTo() from #core instead of Values.spring()')
  }
  return found
})

await eachFile('public/**/*.{webp,png,jpg}', async (path) => {
  const { size } = Bun.file(path)
  if (size <= MAX_ART_BYTES) return []
  return [`${Math.round(size / 1024)} KB, the limit is 400 KB`]
})

if (problems.length > 0) {
  console.error(problems.join('\n'))
  console.error(`\nguard: ${problems.length} problem(s)`)
  process.exit(1)
}
console.log('guard: ok')
