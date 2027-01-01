import type { ReactNode } from 'react'
import { Barcode, Perforation, palette, ReceiptRow, radius, space, type } from '#shared'

type PersonReceiptProps = {
  name: string
  handle: string
  line: string
  member: string
  counts: { label: string; value: string }[]
  children?: ReactNode
}

const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const

/** A person printed as a till receipt: who, where, what they add up to, and what you can do. */
export function PersonReceipt({
  name,
  handle,
  line,
  member,
  counts,
  children,
}: PersonReceiptProps) {
  return (
    <section
      style={{
        backgroundColor: palette.paper,
        borderRadius: radius.sm,
        padding: `${space.lg}px ${space.lg}px ${space.md}px`,
        boxShadow: '0 1px 0 rgba(22, 19, 15, 0.08), 0 6px 18px rgba(22, 19, 15, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
      }}
    >
      <p style={{ ...type.caption, ...ellipsis, color: palette.muted }}>
        kraft · member no. {member}
      </p>
      <h1 style={{ ...type.title, ...ellipsis, color: palette.ink, marginTop: space.sm }}>
        {name}
      </h1>
      <p style={{ ...type.mono, ...ellipsis, color: palette.red }}>@{handle}</p>
      {line ? (
        <p style={{ ...type.caption, ...ellipsis, color: palette.muted, marginTop: 2 }}>{line}</p>
      ) : null}
      <Perforation />
      {counts.map((count) => (
        <ReceiptRow key={count.label} label={count.label} value={count.value} />
      ))}
      <Perforation />
      {children ? <div style={{ display: 'flex', gap: space.sm }}>{children}</div> : null}
      <div style={{ marginTop: space.md, opacity: 0.85 }}>
        <Barcode value={handle} height={32} />
      </div>
    </section>
  )
}
