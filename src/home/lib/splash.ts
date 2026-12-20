import { clamp, mix } from '#math'

export type Screen = { width: number; height: number; inset: number }

export const SPLASH_MS = 2000
/** The still launch screen is 96 points wide and shows the mark with its lobes on the diagonals. */
const STILL = 96 / 44
const STILL_CLOCK = Math.PI / 4 / 0.7
/** Shortest radius of the mark in its own units, so the opening clears every corner. */
const WAIST = 12

const part = (t: number, from: number, to: number) => clamp((t - from) / (to - from), 0, 1)
const soft = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const out = (t: number) => 1 - (1 - t) ** 3

/** Where the mark of the header has its center. */
export const markHome = ({ inset }: Screen) => ({ x: 42, y: inset + 40 })

/**
 * One moment of the launch, `t` from 0 to 1. It starts as the still picture iOS shows, turns
 * through every shape of the mark, opens the home screen through its own outline and flies to its
 * place in the header, where it arrives as the circle the header begins with.
 */
export function splashAt(t: number, screen: Screen) {
  const { width, height } = screen
  const home = markHome(screen)
  const spin = soft(part(t, 0.05, 0.66))
  const fly = part(t, 0.56, 0.96)
  const open = part(t, 0.46, 1)
  const swell = Math.sin(part(t, 0.05, 0.4) * Math.PI) * 0.34
  const crouch = Math.sin(part(t, 0.38, 0.62) * Math.PI) * 0.42
  return {
    mark: {
      clock: mix(STILL_CLOCK, 3, spin),
      turn: spin * Math.PI * 3,
      // Across first, then up: the way there is a curve.
      x: mix(width / 2, home.x, out(fly)),
      y: mix(height / 2, home.y, soft(fly)),
      scale: mix(STILL + swell - crouch, 1, soft(fly)),
    },
    /** Copies that trail behind while it turns. */
    echo: Math.sin(part(t, 0.1, 0.56) * Math.PI),
    hole: {
      clock: mix(1.6, 2.6, open),
      turn: open * 1.4,
      scale: open === 0 ? 0 : (Math.hypot(width, height) / 2 / WAIST + 1) * open ** 2.4,
    },
    rim: Math.sin(open * Math.PI),
    /** How far the home screen behind it has come forward. */
    home: out(part(t, 0.5, 1)),
  }
}
