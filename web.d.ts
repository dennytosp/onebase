import type { CSSProperties as Portable } from 'one/jsx'

/** The types of a browser leave out this name, which shared components use for their styles. */
declare global {
  namespace One {
    type CSSProperties = Portable
  }
}
