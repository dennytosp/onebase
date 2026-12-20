/**
 * Reads the colors of a folder of photographs into a small grid, so the app can name the
 * color under a finger without decoding a picture.
 *
 *   bun scripts/grid.ts <source folder> <output.ts> [columns] [rows]
 *
 * Each photograph becomes one string of six hex digits per cell, row by row. Needs ffmpeg.
 */
import { readdir } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import { $ } from 'bun'

const [source, output, columns = '36', rows = '55'] = process.argv.slice(2)
if (!source || !output) {
  console.error('usage: bun scripts/grid.ts <source folder> <output.ts> [columns] [rows]')
  process.exit(1)
}

const entries: string[] = []
for (const file of (await readdir(source)).sort()) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue
  const scale = `scale=${columns}:${rows}:flags=area`
  const pixels =
    await $`ffmpeg -v error -i ${join(source, file)} -vf ${scale} -f rawvideo -pix_fmt rgb24 -`.arrayBuffer()
  entries.push(`  ${basename(file, extname(file))}: '${Buffer.from(pixels).toString('hex')}',`)
}

await Bun.write(
  output,
  `/** Written by scripts/grid.ts. Six hex digits per cell, row by row. */
export const columns = ${columns}
export const rows = ${rows}

export const grids = {
${entries.join('\n')}
} as const
`,
)
console.log(`${output}: ${entries.length} photographs`)
