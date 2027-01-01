import { createRef, useMemo } from 'react'
import type { Work } from '#services'
import { Photo, Pressable, radius, useLeftBehind } from '#shared'

type KeptTileProps = {
  work: Work
  hidden: boolean
  onOpen: (id: string, element: Element | null) => void
}

/** A kept work, square, in the bag's contact sheet. */
export function KeptTile({ work, hidden, onOpen }: KeptTileProps) {
  const photo = useMemo(() => createRef<HTMLDivElement>(), [])
  const left = useLeftBehind(hidden)
  return (
    <Pressable
      label={`Open ${work.title}`}
      onPress={() => onOpen(work.id, photo.current)}
      testId={`kept-${work.id}`}
      style={{ display: 'block', width: '100%' }}
    >
      <div
        ref={photo}
        motion={left}
        style={{
          width: '100%',
          aspectRatio: '1',
          borderRadius: radius.sm,
          overflow: 'hidden',
        }}
      >
        <Photo src={work.small} alt={work.title} color={work.color} cut={work.cut} />
      </div>
    </Pressable>
  )
}
