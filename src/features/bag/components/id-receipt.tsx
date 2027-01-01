import { Barcode, Perforation, palette, ReceiptRow, radius, space, type } from '#shared'

type IdReceiptProps = {
  name: string
  handle: string
  interests: string[]
  since: string
  count: number
  reminders: number
}

/** The person, printed as the receipt they were handed when they made their bag. */
export function IdReceipt({ name, handle, interests, since, count, reminders }: IdReceiptProps) {
  return (
    <section
      aria-label="Your receipt"
      data-testid="bag-receipt"
      style={{
        backgroundColor: palette.paper,
        borderRadius: radius.sm,
        padding: space.lg,
        boxShadow: '0 10px 30px rgba(22, 19, 15, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: space.sm,
        transform: 'rotate(-0.6deg)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: space.md }}>
        <span style={{ ...type.caption, color: palette.muted }}>KRAFT · RECEIPT</span>
        <span style={{ ...type.caption, color: palette.muted }}>{since}</span>
      </div>
      <h2
        style={{
          ...type.heading,
          color: palette.ink,
          textTransform: 'uppercase',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {name}
      </h2>
      <span
        style={{
          ...type.mono,
          color: palette.red,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        @{handle}
      </span>
      <Perforation />
      <ReceiptRow label="Here for" value={interests.length ? interests.join(', ') : 'Everything'} />
      <ReceiptRow label="Drops set" value={String(reminders)} />
      <ReceiptRow label="Stored on" value="This phone" />
      <ReceiptRow label="Items" value={String(count)} strong />
      <Barcode value={handle} />
    </section>
  )
}
