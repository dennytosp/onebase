import type { MotionStyle } from 'one/values'

type PhotoProps = {
  src: string
  alt?: string
  /** Shown until the image decodes. Pick it from the artwork. */
  tint?: string
  style?: One.CSSProperties
  motion?: MotionStyle
  fit?: 'cover' | 'contain' | 'fill'
}

/** An image that fills its box. Size the box, never the image. */
export function Photo({
  src,
  alt = '',
  tint = '#17171c',
  style,
  motion,
  fit = 'cover',
}: PhotoProps) {
  return (
    <img
      src={src}
      alt={alt}
      motion={motion}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: fit,
        backgroundColor: tint,
        ...style,
      }}
    />
  )
}
