import { One } from 'one'

/** Keeps the still launch screen up until the app has drawn the same mark over it. */
export function holdLaunch() {
  One.LaunchScreen.preventAutoHide()
  // Whatever happens, nobody should look at a still screen for long.
  setTimeout(releaseLaunch, 2500)
}

export function releaseLaunch() {
  One.LaunchScreen.hide()
}
