import * as UI from 'one/ui'
import { useValue } from 'one/values'
import { useLayoutEffect, useRef, useState } from 'react'
import { easeBetween } from '../motion/springs'
import { canDraw } from '../platform/canDraw'

/** Four colors as `#rrggbb`: they sit top left, top right, bottom left and bottom right. */
export type Palette = readonly [string, string, string, string]

type AuraProps = {
  palette: Palette
  /** How fast the colors wander. 0 keeps them still. */
  speed?: number
  /** How far they wander, 0 to 1. */
  sway?: number
  /** Film grain, 0 to about 0.1. */
  grain?: number
  style?: One.CSSProperties
}

const rgb = (hex: string): [number, number, number] => {
  const value = Number.parseInt(hex.slice(1), 16)
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255]
}

const SOURCE = `
fn hash(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(12.9898, 78.233))) * 43758.5453);
}

fn shade(uv: vec2f) -> vec4f {
  let t = uniforms.time * uniforms.speed;
  let s = uniforms.sway;
  let w = uv + s * 0.22 * vec2f(sin(t * 0.7 + uv.y * 4.1), cos(t * 0.6 + uv.x * 3.7));
  let a = mix(uniforms.a0, uniforms.a1, uniforms.way);
  let b = mix(uniforms.b0, uniforms.b1, uniforms.way);
  let c = mix(uniforms.c0, uniforms.c1, uniforms.way);
  let d = mix(uniforms.d0, uniforms.d1, uniforms.way);
  let pa = vec2f(0.12, 0.1) + s * 0.18 * vec2f(sin(t), cos(t * 1.1));
  let pb = vec2f(0.9, 0.18) + s * 0.18 * vec2f(cos(t * 0.9), sin(t * 1.2));
  let pc = vec2f(0.1, 0.88) + s * 0.18 * vec2f(sin(t * 1.3), cos(t * 0.8));
  let pd = vec2f(0.88, 0.92) + s * 0.18 * vec2f(cos(t * 1.1), sin(t * 0.7));
  let wa = exp(-dot(w - pa, w - pa) * 3.2);
  let wb = exp(-dot(w - pb, w - pb) * 3.2);
  let wc = exp(-dot(w - pc, w - pc) * 3.2);
  let wd = exp(-dot(w - pd, w - pd) * 3.2);
  let color = (a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd);
  let noise = (hash(uv * uniforms.resolution) - 0.5) * uniforms.grain;
  return vec4f(color + noise, 1.0);
}
`

/**
 * A mesh of four colors that wander and melt into each other, drawn by the GPU. Give it another
 * palette and it glides there. It fills its parent unless `style` says otherwise.
 */
export function Aura({ palette, speed = 0.5, sway = 1, grain = 0.035, style }: AuraProps) {
  const way = useValue(1)
  const [pair, setPair] = useState({ now: palette, before: palette })
  if (pair.now.join() !== palette.join()) setPair({ now: palette, before: pair.now })
  const shown = useRef(pair.now)

  useLayoutEffect(() => {
    if (shown.current === pair.now) return
    shown.current = pair.now
    way.set(0)
    way.setSource(easeBetween(1, 900))
  }, [pair.now, way])

  const box = { position: 'absolute', inset: 0, ...style } satisfies One.CSSProperties
  const [a, b, , d] = palette
  const still = (
    <div style={{ ...box, backgroundImage: `linear-gradient(135deg, ${a}, ${b} 50%, ${d})` }} />
  )
  // The headless test host has no GPU either.
  if (!canDraw()) return still

  const { now, before } = pair
  return (
    <UI.Shader
      animated={speed > 0}
      style={{ pointerEvents: 'none', ...box }}
      fallback={still}
      source={SOURCE}
      uniforms={{
        way,
        speed,
        sway,
        grain,
        a0: rgb(before[0]),
        b0: rgb(before[1]),
        c0: rgb(before[2]),
        d0: rgb(before[3]),
        a1: rgb(now[0]),
        b1: rgb(now[1]),
        c1: rgb(now[2]),
        d1: rgb(now[3]),
      }}
    />
  )
}
