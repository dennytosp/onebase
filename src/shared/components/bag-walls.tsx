import { type Value, Values } from 'one/values'
import { type ReactNode, useMemo } from 'react'
import { CLAMP } from '../motion/physics'
import { palette } from '../theme/tokens'

export type Mouth = { top: number; bottom: number; side: number }

/** Where the walls stop when the bag frames the view: deeper at the top, where its name is printed. */
export function mouthFor(width: number, height: number): Mouth {
  return {
    top: Math.round(height * 0.2),
    bottom: Math.round(height * 0.1),
    side: Math.round(Math.min(width * 0.12, 64)),
  }
}

type BagWallsProps = {
  /** 0 the bag is shut, 1 its mouth frames the view at `mouth`, 2 the walls are gone past the edges. */
  open: Value<number>
  width: number
  height: number
  /** How far each wall reaches in from its edge when the bag is open to 1. */
  mouth: Mouth
  /** The photograph of kraft paper the walls are made of. */
  paper?: string
  /** Printed on the far wall: it travels with the paper. */
  far?: ReactNode
  testId?: string
}

/**
 * The view from inside a paper bag: four walls of kraft that meet in the middle when the bag is
 * shut and part to frame the world outside. Only transforms move, so parting costs no layout.
 */
export function BagWalls({ open, width, height, mouth, paper, far, testId }: BagWallsProps) {
  const halfW = width / 2
  const halfH = height / 2
  const { top, bottom, left, right } = useMemo(() => {
    const along = (rest: number, past: number) =>
      Values.interpolate(open, [0, 1, 2], [0, rest, past], CLAMP)
    return {
      top: along(-(halfH - mouth.top), -halfH - 24),
      bottom: along(halfH - mouth.bottom, halfH + 24),
      left: along(-(halfW - mouth.side), -halfW - 24),
      right: along(halfW - mouth.side, halfW + 24),
    }
  }, [open, halfH, halfW, mouth.top, mouth.bottom, mouth.side])

  const surface = (shade: string, edge: string): One.CSSProperties => ({
    position: 'absolute',
    backgroundColor: palette.kraft,
    backgroundImage: paper
      ? `linear-gradient(${edge}, ${shade}), url(${paper})`
      : `linear-gradient(${edge}, ${shade})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  })

  return (
    <div
      aria-hidden="true"
      data-testid={testId}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      {/* The side walls sit nearer the eye, so they cover the corners of the far walls. */}
      <div
        motion={{ translateY: top }}
        style={{
          ...surface('rgba(255,240,215,0.05), rgba(60,35,10,0.28)', 'to bottom'),
          left: -2,
          right: -2,
          top: 0,
          height: halfH + 2,
          clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${mouth.top}px), calc(100% - ${mouth.side}px) 100%, ${mouth.side}px 100%, 0 calc(100% - ${mouth.top}px))`,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        {far}
      </div>
      <div
        motion={{ translateY: bottom }}
        style={{
          ...surface('rgba(60,35,10,0.32), rgba(255,240,215,0.04)', 'to bottom'),
          left: -2,
          right: -2,
          bottom: 0,
          height: halfH + 2,
          clipPath: `polygon(${mouth.side}px 0, calc(100% - ${mouth.side}px) 0, 100% ${mouth.bottom}px, 100% 100%, 0 100%, 0 ${mouth.bottom}px)`,
        }}
      />
      <div
        motion={{ translateX: left }}
        style={{
          ...surface('rgba(255,240,215,0.02), rgba(50,28,8,0.42)', 'to right'),
          left: 0,
          top: -2,
          bottom: -2,
          width: halfW + 2,
          clipPath: `polygon(0 0, calc(100% - ${mouth.side}px) 0, 100% ${mouth.top}px, 100% calc(100% - ${mouth.bottom}px), calc(100% - ${mouth.side}px) 100%, 0 100%)`,
        }}
      />
      <div
        motion={{ translateX: right }}
        style={{
          ...surface('rgba(50,28,8,0.42), rgba(255,240,215,0.02)', 'to right'),
          right: 0,
          top: -2,
          bottom: -2,
          width: halfW + 2,
          clipPath: `polygon(${mouth.side}px 0, 100% 0, 100% 100%, ${mouth.side}px 100%, 0 calc(100% - ${mouth.bottom}px), 0 ${mouth.top}px)`,
        }}
      />
    </div>
  )
}
