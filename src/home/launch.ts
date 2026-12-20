import { One } from 'one'

/** Keeps the still launch screen up, so the first drawn frame of the splash can take its place. */
export function holdLaunch() {
  One.LaunchScreen.preventAutoHide()
  // Whatever happens, nobody should look at it for long.
  setTimeout(releaseLaunch, 2500)
}

export function releaseLaunch() {
  One.LaunchScreen.hide()
}
