import type { ModalPresentationProps } from 'one'
import { palette } from '#shared'

/**
 * A full-screen modal on the web, as iOS presents one: it covers everything, the page under it takes
 * no input, and it rises from the bottom edge. Native apps use the system modal instead.
 */
export function WebModal({ open, children }: ModalPresentationProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        backgroundColor: palette.ink,
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 380ms cubic-bezier(0.32, 0.72, 0, 1)',
      }}
    >
      {children}
    </div>
  )
}
