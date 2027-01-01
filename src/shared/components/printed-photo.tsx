import * as UI from 'one/ui'
import type { Cut, Treatment } from '#services'
import { CutWindow } from './cut-window'
import { Photo } from './photo'

type PrintedPhotoProps = {
  src: string
  alt: string
  color?: string
  treatment?: Treatment
  cut?: Cut
}

/** Each ink maps the photograph's light onto the till's paper and inks. WGSL, drawn by the GPU. */
const SHADERS: Record<Exclude<Treatment, 'original'>, string> = {
  riso: `
    fn shade(uv: vec2f) -> vec4f {
      let pixel = sample_content(uv);
      let light = dot(pixel.rgb, vec3f(0.2126, 0.7152, 0.0722));
      let tone = smoothstep(0.12, 0.88, light);
      return vec4f(mix(vec3f(0.70, 0.10, 0.106), vec3f(0.984, 0.976, 0.957), tone), pixel.a);
    }`,
  ink: `
    fn shade(uv: vec2f) -> vec4f {
      let pixel = sample_content(uv);
      let light = dot(pixel.rgb, vec3f(0.2126, 0.7152, 0.0722));
      let tone = clamp((light - 0.5) * 1.6 + 0.5, 0.0, 1.0);
      return vec4f(mix(vec3f(0.086, 0.075, 0.059), vec3f(0.984, 0.976, 0.957), tone), pixel.a);
    }`,
  kraft: `
    fn shade(uv: vec2f) -> vec4f {
      let pixel = sample_content(uv);
      let light = dot(pixel.rgb, vec3f(0.2126, 0.7152, 0.0722));
      let warm = mix(vec3f(0.42, 0.30, 0.19), vec3f(0.98, 0.93, 0.84), light);
      return vec4f(mix(pixel.rgb, warm, 0.7), pixel.a);
    }`,
}

/** A photograph printed in one of the till's inks: the same box, cropped, never stretched. */
export function PrintedPhoto({ src, alt, color, treatment = 'original', cut }: PrintedPhotoProps) {
  const photo = <Photo src={src} alt={alt} color={color} />
  const printed =
    treatment === 'original' ? (
      photo
    ) : (
      <UI.ShaderEffect source={SHADERS[treatment]} active style={{ width: '100%', height: '100%' }}>
        {photo}
      </UI.ShaderEffect>
    )
  // The shader reads all of what it holds, so the window is cut outside it.
  return cut ? (
    <CutWindow cut={cut} color={color}>
      {printed}
    </CutWindow>
  ) : (
    printed
  )
}
