/** The mark on the launch screen, in points: `native.app.splash.width` in one.config.ts. */
export const LAUNCH_MARK = 88
/** The mark at the head of the home tab, in points. */
export const HOME_MARK = 40

type Screen = { width: number; height: number; top: number }
type Place = { left: number; top: number }

/**
 * Where the mark flies. It is drawn at the launch screen's size, centered on its place on the home
 * tab, and starts moved so that it lies exactly on the launch screen's mark, in the middle of the
 * screen. On the way it shrinks to the home tab's size; drawn large and shrunk, it stays sharp.
 */
export function flight(screen: Screen, place: Place) {
  const from = { x: screen.width / 2, y: screen.height / 2 }
  const to = { x: place.left + HOME_MARK / 2, y: place.top + HOME_MARK / 2 }
  return {
    box: { left: to.x - LAUNCH_MARK / 2, top: to.y - LAUNCH_MARK / 2, size: LAUNCH_MARK },
    dx: from.x - to.x,
    dy: from.y - to.y,
    scale: HOME_MARK / LAUNCH_MARK,
  }
}
