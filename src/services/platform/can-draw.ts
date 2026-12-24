import * as UI from 'one/ui'

let supported: boolean | undefined

/** False where there is no canvas: headless tests, and Linux. Screens then leave the drawing out. */
export function canDraw() {
  supported ??= hasCanvas()
  return supported
}

function hasCanvas() {
  try {
    UI.Drawing.Paint().dispose()
    return true
  } catch {
    return false
  }
}
