import type { Person, Work } from '#services'
import {
  BagToggle,
  InkButton,
  Perforation,
  Photo,
  Pressable,
  palette,
  ReceiptRow,
  Stamp,
  space,
  type,
} from '#shared'

type WorkInfoProps = {
  work: Work
  maker?: Person
  more: Work[]
  onMessage: () => void
  onOpen: (id: string) => void
  mine: boolean
  onProfile: () => void
  onRemove: () => void
}

const KIND: Record<Work['kind'], string> = { fashion: 'Fashion', art: 'Art', object: 'Object' }

/** The slip under an opened work: what it is, who made it, and what to do with it. */
export function WorkInfo({
  work,
  maker,
  more,
  onMessage,
  onOpen,
  mine,
  onProfile,
  onRemove,
}: WorkInfoProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: space.md }}>
      <Stamp as="h2" size="title" tilt={-1} testId="work-title">
        {work.title}
      </Stamp>
      <div style={{ display: 'flex', alignItems: 'center', gap: space.md }}>
        <Pressable
          label={`Open @${work.maker}`}
          onPress={onProfile}
          testId="work-maker"
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 44,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <p
            style={{
              ...type.bodyStrong,
              color: palette.ink,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {mine ? 'You' : (maker?.name ?? work.maker)}
          </p>
          <p style={{ ...type.caption, color: palette.muted }}>
            @{work.maker}
            {maker ? ` · ${maker.craft.toUpperCase()} · ${maker.city.toUpperCase()}` : ''}
          </p>
        </Pressable>
        {mine ? (
          <InkButton
            label="Remove"
            tone="outline"
            icon="close"
            onPress={onRemove}
            testId="work-remove"
          />
        ) : (
          <InkButton
            label="Message"
            tone="outline"
            icon="chat"
            onPress={onMessage}
            testId="work-message"
          />
        )}
      </div>
      <BagToggle id={work.id} title={work.title} size="large" />
      <Perforation />
      <ReceiptRow label="Kind" value={KIND[work.kind]} />
      <ReceiptRow label="Size" value={`${work.width} × ${work.height}`} />
      <ReceiptRow label="Photo" value={work.photographer} />
      <ReceiptRow label="Licence" value={work.license.replace(' License', '')} />
      {more.length ? (
        <>
          <Perforation />
          <span style={{ ...type.label, color: palette.muted }}>More by @{work.maker}</span>
          <div style={{ display: 'flex', gap: space.sm, flexWrap: 'wrap' }}>
            {more.map((other) => (
              <Pressable
                key={other.id}
                label={`Open ${other.title}`}
                onPress={() => onOpen(other.id)}
                style={{ width: 96, height: 120, overflow: 'hidden', borderRadius: 4 }}
              >
                <Photo src={other.small} alt={other.title} color={other.color} />
              </Pressable>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
