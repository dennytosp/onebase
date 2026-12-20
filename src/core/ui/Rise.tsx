import { style } from 'one'
import type { ReactNode } from 'react'

const rise = style({
  opacity: { default: 1, starting: 0 },
  transform: { default: 'translateY(0px)', starting: 'translateY(18px)' },
  transitionProperty: 'opacity, transform',
  transitionDuration: '520ms',
  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
})

type RiseProps = { children: ReactNode; order?: number; style?: One.CSSProperties }

/** Lifts content in when it mounts. Change its `key` to play it again. */
export function Rise({ children, order = 0, style: override }: RiseProps) {
  return (
    <div {...rise} style={{ ...override, transitionDelay: `${order * 45}ms` }}>
      {children}
    </div>
  )
}
