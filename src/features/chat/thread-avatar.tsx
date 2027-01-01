import { Photo, palette, radius, type } from '#shared'

type ThreadAvatarProps = {
  title: string
  photo: { src: string; color: string } | null
  initials: string
  size?: number
}

/** A maker shows their first work; a club is a scrap of kraft with its initials stamped in red. */
export function ThreadAvatar({ title, photo, initials, size = 52 }: ThreadAvatarProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: radius.sm,
        overflow: 'hidden',
        backgroundColor: palette.kraft,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {photo ? (
        <Photo src={photo.src} alt={title} color={photo.color} />
      ) : (
        <span
          style={{
            ...type.heading,
            fontSize: Math.round(size * 0.46),
            lineHeight: `${Math.round(size * 0.5)}px`,
            color: palette.red,
            transform: 'rotate(-4deg)',
            paddingTop: 2,
          }}
        >
          {initials}
        </span>
      )}
    </div>
  )
}
