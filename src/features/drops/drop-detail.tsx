import * as UI from 'one/ui'
import { Barcode, Perforation, Photo, palette, ReceiptRow, radius, space, type } from '#shared'
import { CountdownLabel } from './countdown-label'
import type { DropView } from './drop-view'
import { RemindButton } from './remind-button'
import { RemindedStamp } from './reminded-stamp'

type DropDetailProps = { card: DropView; onRemind: () => void }

/** The whole receipt of a drop: its poster, what it is, where and when, and the reminder. */
export function DropDetail({ card, onRemind }: DropDetailProps) {
  const { drop, work } = card
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: space.lg, padding: space.lg }}>
      <div
        style={{
          position: 'relative',
          height: 'min(260px, 30vh)',
          borderRadius: radius.sm,
          overflow: 'hidden',
          backgroundColor: work?.color ?? palette.kraft,
          flexShrink: 0,
        }}
      >
        {work ? (
          <Photo src={work.src} alt={work.title} color={work.color} focus="center 25%" />
        ) : null}
        <CountdownLabel number={card.number} words={card.words} size="sheet" />
        <RemindedStamp on={card.reminded} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: space.sm }}>
        <UI.Sheet.Title style={{ ...type.title, color: palette.ink }}>{drop.title}</UI.Sheet.Title>
        <UI.Sheet.Description style={{ ...type.body, color: palette.ink }}>
          {drop.about}
        </UI.Sheet.Description>
      </div>
      <div>
        <Perforation />
        <ReceiptRow label="Place" value={<Clipped text={drop.place} />} />
        <ReceiptRow label="Opens" value={card.day} />
        <ReceiptRow label="Kind" value={drop.kind.toUpperCase()} />
        <ReceiptRow label="Left" value={`${card.number} ${card.words}`.toUpperCase()} strong />
        <Perforation />
      </div>
      <RemindButton on={card.reminded} onPress={onRemind} wide testId="drop-sheet-remind" />
      <Barcode value={drop.id} height={36} />
    </div>
  )
}

function Clipped({ text }: { text: string }) {
  return (
    <span
      style={{
        display: 'block',
        maxWidth: 220,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      {text}
    </span>
  )
}
