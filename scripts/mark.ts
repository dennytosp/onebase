/**
 * Writes every file made from the mark, "1b", whose strokes are in src/features/home/lib/mark.ts:
 *
 *   bun scripts/mark.ts
 *
 * assets/icon.svg and icon.png (1024 px, the app icon), assets/mark.svg and mark-dark.svg (the
 * launch screen in each scheme). Needs rsvg-convert. Look at the icon at 60 px after a change.
 */
import { $ } from 'bun'
import { MARK } from '../src/features/home/lib/mark'
import { fixed } from '../src/shared/theme/tokens'

const { size: SIZE, stroke, strokes } = MARK

function glyph(color: string) {
  const paths = strokes.map((d) => `<path d="${d}"/>`).join('')
  return `<g fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>`
}

const svg = (body: string, background?: string) =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">`,
    '<title>onebase</title>',
    background ? `<rect width="${SIZE}" height="${SIZE}" fill="${background}"/>` : '',
    body,
    '</svg>\n',
  ].join('')

await Bun.write('assets/icon.svg', svg(glyph(fixed.dark.ink), fixed.dark.ground))
await Bun.write('assets/mark.svg', svg(glyph(fixed.light.ink)))
await Bun.write('assets/mark-dark.svg', svg(glyph(fixed.dark.ink)))
await $`rsvg-convert -w ${SIZE} -h ${SIZE} assets/icon.svg -o assets/icon.png`
console.log('wrote assets/icon.svg, icon.png, mark.svg, mark-dark.svg')
