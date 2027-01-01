import { One } from 'one'

/**
 * Calls `receive` with the height the keyboard is about to take (0 when it goes). The keyboard
 * values do not reach a full-screen modal on iOS, the system's own events do.
 */
export function onKeyboard(receive: (height: number) => void) {
  const show = One.Keyboard.onEvent('keyboardWillShow', (event) =>
    receive(event.endCoordinates.height),
  )
  const hide = One.Keyboard.onEvent('keyboardWillHide', () => receive(0))
  return () => {
    show()
    hide()
  }
}

/** Puts the keyboard away, so a slip that asks something is never answered under it. */
export function hideKeyboard() {
  One.Keyboard.dismiss()
}

/** Whether the keyboard is up, followed from the system's own events. */
let up = false
One.Keyboard.onEvent('keyboardWillShow', () => {
  up = true
})
One.Keyboard.onEvent('keyboardWillHide', () => {
  up = false
})

/**
 * Runs `then` once the keyboard is away. A picture measured while the keyboard still covers half
 * the screen would fly from where it no longer is, so with the keyboard up this waits for it to go.
 */
export function afterKeyboard(then: () => void) {
  if (!up) {
    then()
    return
  }
  let done = false
  const run = () => {
    if (done) return
    done = true
    stop()
    clearTimeout(timer)
    then()
  }
  const stop = One.Keyboard.onEvent('keyboardDidHide', run)
  const timer = setTimeout(run, 450)
  One.Keyboard.dismiss()
}
