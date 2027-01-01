import { palette } from '../theme/tokens'

/** The dashed line a receipt is torn along, between its sections. */
export function Perforation() {
  return (
    <div
      aria-hidden="true"
      style={{ height: 0, borderTop: `2px dashed ${palette.line}`, margin: '10px 0' }}
    />
  )
}
