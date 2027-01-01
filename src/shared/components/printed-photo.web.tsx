import type { Cut, Treatment } from '#services'
import { Photo } from './photo'

type PrintedPhotoProps = {
  src: string
  alt: string
  color?: string
  treatment?: Treatment
  cut?: Cut
}

/** On the web the till's inks are CSS filters over the photograph, still, never animated. */
const FILTERS: Record<Treatment, string | undefined> = {
  original: undefined,
  riso: 'grayscale(1) contrast(1.35) brightness(1.08)',
  ink: 'grayscale(1) contrast(1.6)',
  kraft: 'sepia(0.65) contrast(1.08) saturate(0.9)',
}

/** A photograph printed in one of the till's inks: the same box, cropped, never stretched. */
export function PrintedPhoto({ src, alt, color, treatment = 'original', cut }: PrintedPhotoProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Photo src={src} alt={alt} color={color} cut={cut} style={{ filter: FILTERS[treatment] }} />
      {treatment === 'riso' ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#b3191b',
            mixBlendMode: 'screen',
            opacity: 0.9,
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </div>
  )
}
