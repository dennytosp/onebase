import { Icon, Pressable, palette, radius, space, type } from '#shared'

type GalleryAsideProps = {
  greeting: string
  count: number
  onMe: () => void
  onMake: () => void
}

const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const

/** Beside the title: who I am (my page), what is in my bag, and the red button that prints. */
export function GalleryAside({ greeting, count, onMe, onMake }: GalleryAsideProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: space.sm, minWidth: 0 }}>
      <div
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', minWidth: 0 }}
      >
        <Pressable
          label="My page"
          onPress={onMe}
          testId="my-profile"
          style={{ minHeight: 44, display: 'flex', alignItems: 'flex-end', maxWidth: 150 }}
        >
          <span
            style={{
              ...type.caption,
              ...ellipsis,
              color: palette.ink,
              textDecoration: 'underline',
              textDecorationColor: palette.line,
              textUnderlineOffset: 3,
            }}
          >
            {greeting}
          </span>
        </Pressable>
        <span style={{ ...type.label, ...ellipsis, color: palette.red }} data-testid="bag-count">
          {count} in bag
        </span>
      </div>
      <Pressable
        label="Make a print"
        onPress={onMake}
        testId="make-button"
        style={{
          minHeight: 44,
          padding: '0 12px 0 8px',
          borderRadius: radius.sm,
          backgroundColor: palette.red,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          flexShrink: 0,
        }}
      >
        <Icon name="camera" size={18} color={palette.onInk} />
        <span style={{ ...type.label, color: palette.onInk }}>Make</span>
      </Pressable>
    </div>
  )
}
