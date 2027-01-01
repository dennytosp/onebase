import {
  Barcode,
  below,
  InkButton,
  Perforation,
  Pressable,
  palette,
  ReceiptRow,
  Stamp,
  space,
  type,
} from '#shared'
import type { useSignIn } from '../hooks/use-sign-in'
import { ReceiptField } from './receipt-field'

type SignInSheetProps = { sign: ReturnType<typeof useSignIn>; chosen: string[] }

/** The slip pulled out of the bag, grown to a sheet: the person writes who they are on it. */
export function SignInSheet({ sign, chosen }: SignInSheetProps) {
  const stamped = sign.stage === 'stamped'
  return (
    <div
      motion={sign.sheet}
      data-testid="sign-in-sheet"
      style={{ position: 'absolute', inset: 0, backgroundColor: palette.paper, zIndex: 3 }}
    >
      <div
        motion={sign.print}
        style={{
          height: '100%',
          boxSizing: 'border-box',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          padding: `${below('top', space.md)} ${space.xl}px ${below('bottom', space.xl)}`,
          display: 'flex',
          flexDirection: 'column',
          gap: space.md,
          maxWidth: 520,
          margin: '0 auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', minHeight: 44 }}>
          <Pressable
            label="Back to the bag"
            onPress={() => void sign.tuck()}
            disabled={stamped}
            style={{ minHeight: 44, minWidth: 44, display: 'flex', alignItems: 'center' }}
          >
            <span style={{ ...type.label, color: palette.ink }}>← Bag</span>
          </Pressable>
          <span style={{ ...type.caption, color: palette.muted, marginLeft: 'auto' }}>
            NO. 0001 · ON THIS PHONE
          </span>
        </div>
        <Stamp as="h1" size="poster" tilt={-2}>
          Your bag.
        </Stamp>
        <ReceiptField
          label="Name"
          value={sign.name}
          onChange={sign.setName}
          placeholder="Lin Tran"
          error={sign.nameError}
          testId="sign-in-name"
        />
        <ReceiptField
          label="Handle"
          prefix="@"
          value={sign.handle}
          onChange={sign.setHandle}
          placeholder="lin.tran"
          error={sign.handleError}
          testId="sign-in-handle"
          onSubmit={() => void sign.submit()}
        />
        <InkButton
          wide
          tone="red"
          label={stamped ? 'Stamped' : 'Stamp it'}
          onPress={() => void sign.submit()}
          disabled={stamped}
          testId="sign-in-submit"
        />
        <Perforation />
        <ReceiptRow label="Here for" value={chosen.length ? `${chosen.length}` : 'Everything'} />
        <ReceiptRow label="Stored on" value="This phone" />
        <ReceiptRow label="Total" value="0.00" strong />
        <Barcode value={sign.handle || 'kraft'} />
        <span style={{ ...type.caption, color: palette.muted, textAlign: 'center' }}>
          No password, no email. Your bag lives on this phone.
        </span>
      </div>
      {stamped ? (
        <div
          aria-live="polite"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            // The form steps back under the stamp, so nothing it printed fights the ink.
            backgroundColor: 'rgba(251, 249, 244, 0.88)',
          }}
        >
          <div
            motion={sign.stampMotion}
            style={{
              transform: 'rotate(-8deg)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: space.xs,
              maxWidth: '86%',
            }}
          >
            <Stamp size="poster" framed testId="welcome-stamp">
              Welcome
            </Stamp>
            <span
              style={{
                ...type.label,
                color: palette.red,
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              @{sign.handle}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  )
}
