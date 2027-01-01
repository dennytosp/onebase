import type { ReactNode } from 'react'
import type { Cut } from '#services'

type CutWindowProps = { cut: Cut; color?: string; children: ReactNode }

/** Shows only the `cut` part of what it holds, scaled to fill its own box. */
export function CutWindow({ cut, color, children }: CutWindowProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: color,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: `${(-cut.x / cut.w) * 100}%`,
          top: `${(-cut.y / cut.h) * 100}%`,
          width: `${100 / cut.w}%`,
          height: `${100 / cut.h}%`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
