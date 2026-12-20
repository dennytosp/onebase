import * as UI from 'one/ui'
import type { Value } from 'one/values'
import { lazy, Sketch } from './Sketch'

const { Drawing } = UI
const GLYPHS = '0123456789:.,\'"'
const NARROW = new Set([':', '.', ',', "'"])

type Weight = 'Light' | 'Bold'
type GlyphSet = Map<string, ReturnType<ReturnType<typeof Drawing.ParagraphBuilder.Make>['build']>>

/** Every glyph laid out once per size. Painting them costs no layout and no render. */
const sets = new Map<string, () => GlyphSet>()

function glyphSet(size: number, weight: Weight) {
  const key = `${size}${weight}`
  const known = sets.get(key)
  if (known) return known()
  const make = lazy(
    () =>
      new Map(
        [...GLYPHS].map((glyph) => {
          const text = Drawing.ParagraphBuilder.Make({
            textAlign: Drawing.TextAlign.Center,
            textStyle: {
              color: Drawing.Color('#ffffff'),
              fontFamilies: ['Helvetica Neue'],
              fontSize: size,
              fontStyle: { weight: Drawing.FontWeight[weight] },
            },
          })
            .addText(glyph)
            .build()
          text.layout(size)
          return [glyph, text] as const
        }),
      ),
  )
  sets.set(key, make)
  return make()
}

export function figuresWidth(text: string, size: number) {
  let width = 0
  for (const glyph of text) width += size * (NARROW.has(glyph) ? 0.28 : 0.565)
  return width
}

type FiguresProps = {
  /** Read again on every frame in which a signal changed. */
  text: () => string
  signals: readonly Value<number>[]
  size: number
  width: number
  weight?: Weight
}

/** Figures that change many times a second. As text, each change would render React. */
export function Figures({ text, signals, size, width, weight = 'Bold' }: FiguresProps) {
  const height = Math.round(size * 1.1)
  return (
    <Sketch
      width={width}
      height={height}
      signals={signals}
      draw={(canvas) => {
        const glyphs = glyphSet(size, weight)
        let x = 0
        for (const glyph of text()) {
          const advance = figuresWidth(glyph, size)
          const drawn = glyphs.get(glyph)
          drawn?.paint(canvas, x + (advance - size) / 2, (height - drawn.getHeight()) / 2)
          x += advance
        }
      }}
    />
  )
}
