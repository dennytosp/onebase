/** Every browser has a canvas. The host of `one test` has not even a document to make one in. */
export function canDraw() {
  return typeof document.createElement === 'function'
}
