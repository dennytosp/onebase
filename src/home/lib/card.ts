export const CARD_HEIGHT = 236
export const CARD_GAP = 16
/** Points the picture of a card may drift up or down while the home screen scrolls. */
export const PARALLAX = 34
/** As narrow as a card may get before one less lies beside it. */
const NARROWEST = 360

/** One column on a phone, more of them in a wide window. `width` is the room for the cards. */
export function homeGrid(width: number) {
  const columns = Math.max(1, Math.floor((width + CARD_GAP) / (NARROWEST + CARD_GAP)))
  return {
    columns,
    /** How far down the list a card begins. */
    top: (index: number) => Math.floor(index / columns) * (CARD_HEIGHT + CARD_GAP),
  }
}
