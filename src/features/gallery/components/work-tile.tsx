import { memo } from 'react'
import type { Work } from '#services'
import {
  BagToggle,
  Pressable,
  PrintedPhoto,
  palette,
  radius,
  ratioOf,
  space,
  type,
  useLeftBehind,
} from '#shared'
import { MakerLink } from './maker-link'
import { useTile } from './use-tile'

type WorkTileProps = { work: Work; hidden: boolean; onMaker: (handle: string) => void }

/** A work in the grid: its photograph at its own shape, its title typed under it, a bag to drop it in. */
export const WorkTile = memo(function WorkTile({ work, hidden, onMaker }: WorkTileProps) {
  const left = useLeftBehind(hidden)
  const tile = useTile(work.id)
  return (
    <article
      style={{ display: 'flex', flexDirection: 'column', gap: space.xs, position: 'relative' }}
    >
      <Pressable
        label={`Open ${work.title} by @${work.maker}`}
        onPress={tile.open}
        testId={`tile-${work.id}`}
        style={{ display: 'block', width: '100%' }}
      >
        <div
          ref={tile.photo}
          motion={left}
          style={{
            width: '100%',
            aspectRatio: `1 / ${ratioOf(work.width, work.height)}`,
            borderRadius: radius.sm,
            overflow: 'hidden',
          }}
        >
          <PrintedPhoto
            src={work.small}
            alt={work.title}
            color={work.color}
            treatment={work.treatment}
            cut={work.cut}
          />
        </div>
      </Pressable>
      <div style={{ position: 'absolute', top: 2, right: 2 }}>
        <BagToggle id={work.id} title={work.title} />
      </div>
      <p
        style={{
          ...type.label,
          fontSize: 12,
          color: palette.ink,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {work.title}
      </p>
      <MakerLink handle={work.maker} workId={work.id} onPress={onMaker} />
    </article>
  )
})
