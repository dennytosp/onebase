import { Pressable, palette, type } from '#shared'

type MakerLinkProps = { handle: string; workId: string; onPress: (handle: string) => void }

/** The maker under a tile: a full 44 point line that opens their page. */
export function MakerLink({ handle, workId, onPress }: MakerLinkProps) {
  return (
    <Pressable
      label={`Open @${handle}`}
      onPress={() => onPress(handle)}
      testId={`maker-${workId}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        minHeight: 44,
        marginTop: -12,
        width: '100%',
      }}
    >
      <span
        style={{
          ...type.caption,
          color: palette.muted,
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          textDecoration: 'underline',
          textDecorationColor: palette.line,
          textUnderlineOffset: 3,
        }}
      >
        @{handle}
      </span>
    </Pressable>
  )
}
