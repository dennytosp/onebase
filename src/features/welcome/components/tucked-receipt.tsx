import type { MotionStyle } from 'one/values'
import type { RefObject } from 'react'
import {
  InkButton,
  Perforation,
  Pressable,
  palette,
  ReceiptRow,
  Stamp,
  StampChip,
  space,
  type,
} from '#shared'
import type { Slip } from '../lib/pages'

type TuckedReceiptProps = {
  slip: Slip
  page: number
  count: number
  feed: MotionStyle
  interests: readonly string[]
  chosen: string[]
  onChoose: (label: string) => void
  onNext: () => void
  onBack: () => void
  boxRef: RefObject<HTMLDivElement | null>
}

/** The till receipt tucked in the bag: one slip printed at a time, the next one fed from below. */
export function TuckedReceipt({
  slip,
  page,
  count,
  feed,
  interests,
  chosen,
  onChoose,
  onNext,
  onBack,
  boxRef,
}: TuckedReceiptProps) {
  const last = page === count - 1
  return (
    <div
      ref={boxRef}
      data-testid="welcome-receipt"
      style={{
        backgroundColor: palette.paper,
        padding: `${space.lg}px ${space.lg}px ${space.md}px`,
        boxShadow: '0 18px 40px rgba(40, 22, 6, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        gap: space.sm,
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ ...type.caption, color: palette.muted }}>KRAFT · RECEIPT</span>
        <span style={{ ...type.caption, color: palette.muted }} data-testid="welcome-step">
          {`${page + 1}/${count}`}
        </span>
      </div>
      <div motion={feed} style={{ display: 'flex', flexDirection: 'column', gap: space.sm }}>
        <Stamp as="h1" size="title" tilt={-2}>
          {slip.stamp}
        </Stamp>
        <p style={{ ...type.mono, color: palette.ink }}>{slip.note}</p>
        <Perforation />
        {slip.lines.map((line) => (
          <ReceiptRow key={line.label} label={line.label} value={line.value} />
        ))}
        {last ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: space.sm }}>
            {interests.map((label) => (
              <StampChip
                key={label}
                label={label}
                selected={chosen.includes(label)}
                onPress={() => onChoose(label)}
                testId={`interest-${label.toLowerCase()}`}
              />
            ))}
          </div>
        ) : null}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: space.sm, marginTop: space.sm }}>
        {page > 0 ? (
          <Pressable
            label="Back"
            onPress={onBack}
            style={{ minHeight: 52, minWidth: 64, display: 'flex', alignItems: 'center' }}
          >
            <span style={{ ...type.label, color: palette.ink }}>Back</span>
          </Pressable>
        ) : null}
        <div style={{ flex: 1 }}>
          <InkButton
            wide
            tone={last ? 'red' : 'ink'}
            label={last ? 'Make my bag' : 'Next'}
            onPress={onNext}
            testId="welcome-next"
          />
        </div>
      </div>
    </div>
  )
}
