/**
 * Writes CREDITS.md from a list of photos, keeping only files the app ships.
 *
 *   bun scripts/credits.ts <credits.json>
 *
 * The list holds `{ file: "matinee/salt", photographer, url }` entries.
 */
import { Glob } from 'bun'

type Credit = { file: string; photographer: string; url: string }

const source = process.argv[2]
if (!source) {
  console.error('usage: bun scripts/credits.ts <credits.json>')
  process.exit(1)
}

/** Covers drawn by the app itself, not photographed. */
const drawn = /\/cover\.webp$/

const shipped = new Set<string>()
for await (const path of new Glob('**/*.webp').scan('public/art')) {
  if (!drawn.test(path)) shipped.add(path.replace(/(-blur|-mono|-thumb|-mini)?\.webp$/, ''))
}

const credits: Credit[] = await Bun.file(source).json()
const used = credits
  .filter((credit) => shipped.has(credit.file))
  .sort((a, b) => a.file.localeCompare(b.file))

const missing = [...shipped].filter((file) => !used.some((credit) => credit.file === file))
if (missing.length > 0) {
  console.error(`no credit for: ${missing.join(', ')}`)
  process.exit(1)
}

const rows = used.map(
  ({ file, photographer, url }) => `| \`${file}\` | [${photographer}](${url}) |`,
)
const text = `# Credits

Photographs come from [Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license) and from [StockSnap](https://stocksnap.io), where
they are released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The people in them
have no connection to this project, and the names shown in the app are invented.

Pictures of space come from the [NASA image library](https://images.nasa.gov) and are used under its
[media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). NASA does not endorse
this project.

| Picture | Photographer |
| --- | --- |
${rows.join('\n')}
`
await Bun.write('CREDITS.md', text)
console.log(`CREDITS.md: ${used.length} photographs`)
