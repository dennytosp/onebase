/**
 * Writes CREDITS.md from a list of photos, keeping only files the app ships.
 *
 *   bun scripts/credits.ts <credits.json>
 *
 * The list holds `{ file: "tide/shore", photographer, url, license }` entries.
 */
import { existsSync } from 'node:fs'
import { Glob } from 'bun'

type Credit = { file: string; photographer: string; url: string; license: string }

const source = process.argv[2]
if (!source) {
  console.error('usage: bun scripts/credits.ts <credits.json>')
  process.exit(1)
}

/** Covers drawn by the app itself, not photographed. */
const drawn = /\/cover\.webp$/

const shipped = new Set<string>()
const art = existsSync('public/art') ? new Glob('**/*.webp').scan('public/art') : []
for await (const path of art) {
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
  ({ file, photographer, url, license }) =>
    `| \`${file}\` | [${photographer}](${url}) | ${license} |`,
)
const text = `# Credits

Every photograph an app ships gets a row here: the file under \`public/art\`, the photographer and the page it
came from, with its license. \`bun scripts/credits.ts\` writes the table from a list. The people in the
photographs have no connection to this project.

| Picture | Photographer | License |
| --- | --- | --- |
${rows.join('\n')}
`
await Bun.write('CREDITS.md', text)
console.log(`CREDITS.md: ${used.length} photographs`)
