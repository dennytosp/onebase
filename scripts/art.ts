/**
 * Turns raw artwork into what the app ships.
 *
 *   bun scripts/art.ts <source folder> <feature slug> [width]
 *
 * Writes public/art/<slug>/<name>.webp and a small <name>-blur.webp. Features
 * stretch the blurred copy instead of running a blur filter on every frame.
 * Needs cwebp and ffmpeg.
 */
import { mkdir, readdir, rm } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import { $ } from 'bun'

const [source, slug, width = '848'] = process.argv.slice(2)
if (!source || !slug) {
  console.error('usage: bun scripts/art.ts <source folder> <feature slug> [width]')
  process.exit(1)
}

const out = join('public', 'art', slug)
await mkdir(out, { recursive: true })

for (const file of await readdir(source)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue
  const name = basename(file, extname(file))
  const input = join(source, file)
  const soft = join(out, `${name}-soft.png`)

  await $`cwebp -quiet -q 80 -resize ${width} 0 ${input} -o ${join(out, `${name}.webp`)}`
  await $`ffmpeg -v error -y -i ${input} -vf scale=160:-1,gblur=sigma=10 -frames:v 1 ${soft}`
  await $`cwebp -quiet -q 82 ${soft} -o ${join(out, `${name}-blur.webp`)}`
  await rm(soft)
  console.log(`${slug}/${name}`)
}
