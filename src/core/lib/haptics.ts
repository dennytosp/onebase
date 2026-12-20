import { One } from 'one'

/** A light tick while moving between choices. */
export function tick() {
  One.Haptics.selection()
}

/** Something landed. */
export function thud(style: 'light' | 'medium' | 'soft' | 'rigid' = 'light') {
  One.Haptics.impact(style)
}

export function celebrate() {
  One.Haptics.notification('success')
}
