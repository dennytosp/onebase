import type { Cut } from '#services'
import { CutWindow } from './cut-window'

type PhotoProps = {
  src: string
  alt: string
  /** Shown until the picture arrives, so a tile is never an empty hole. */
  color?: string
  style?: One.CSSProperties
  /** 'center 30%' keeps a face in a tall crop. */
  focus?: string
  /** Shows only this part of the picture, scaled to fill the box. */
  cut?: Cut
}

/** A photograph that fills its box and is cropped, never stretched. */
export function Photo({ src, alt, color = '#c9a37b', style, focus = 'center', cut }: PhotoProps) {
  if (cut) {
    return (
      <CutWindow cut={cut} color={color}>
        <Photo src={src} alt={alt} color={color} style={style} focus={focus} />
      </CutWindow>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: focus,
        backgroundColor: color,
        userSelect: 'none',
        ...style,
      }}
    />
  )
}
