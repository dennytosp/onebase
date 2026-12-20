export type Feature = {
  slug: string
  title: string
  tagline: string
  /** Two or three words about the motion, shown on its card. */
  moves: readonly string[]
  /** A picture the page itself shows first. The card grows until the two lie on each other. */
  cover: string
  /** Its width divided by its height. */
  ratio: number
  accent: string
}
