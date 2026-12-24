/**
 * Rules a linter cannot express. Run with `bun run guard`; CI runs it too.
 *
 * 1. No source file is longer than 250 lines.
 * 2. A feature imports only from #shared, #services, One and its own folder; home may also read
 *    #catalog and #brand.
 * 3. #shared imports only #services, and #services imports no alias: neither knows the app.
 * 4. A screen calls one hook, use<Name>Screen from use-<name>-screen.ts beside it, and nothing else.
 * 5. Only src/services/platform and files such as bar.macos.tsx know which platform they run on.
 * 6. Such a file stands beside a bar.tsx for all the other platforms.
 * 7. Springs come from src/shared/motion/springs.ts.
 * 8. lib/ of a feature is pure: it imports #math and its own folder, so unit tests need no host.
 * 9. Artwork stays under 400 KB per file.
 * 10. Files are kebab-case, and a component or a hook is named after its file: ActCard in act-card.tsx.
 */
import { existsSync } from 'node:fs'
import { Glob } from 'bun'
import { checkHost, checkIsland, checkName, checkPure, checkScreen, checkVariant } from './rules'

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
    ...checkName(path, source),
    ...checkHost(path, source),
    ...checkVariant(path, existsSync),
  ]
  if (lines > MAX_LINES) found.push(`${lines} lines, the limit is ${MAX_LINES}; split it`)
  if (path.startsWith('src/features/') && /Values\.spring\(/.test(source)) {
    found.push('use springTo() from #shared instead of Values.spring()')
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
