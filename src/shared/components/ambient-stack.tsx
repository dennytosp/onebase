import type { Value } from 'one/values'
import { useFocus } from '../motion/use-offset'

type AmbientStackProps = {
  /** Blurred copies made by scripts/art.ts, in carousel order. */
  sources: readonly string[]
  position: Value<number>
  /** Darkens the light so text stays readable on bright pictures. */
  scrim?: string
}

/** The glow of the centered item, crossfading with the carousel itself. */
export function AmbientStack({ sources, position, scrim }: AmbientStackProps) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {sources.map((source, index) => (
        <Glow key={source} source={source} index={index} position={position} />
      ))}
      {scrim ? <div style={{ position: 'absolute', inset: 0, backgroundColor: scrim }} /> : null}
    </div>
  )
}

type GlowProps = { source: string; index: number; position: Value<number> }

function Glow({ source, index, position }: GlowProps) {
  const opacity = useFocus(position, index)
  return (
    <img
      src={source}
      alt=""
      motion={{ opacity }}
      style={{
        position: 'absolute',
        top: -40,
        left: -40,
        width: 'calc(100% + 80px)',
        height: 'calc(100% + 80px)',
        objectFit: 'cover',
      }}
    />
  )
}
