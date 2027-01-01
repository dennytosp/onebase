import type { Work } from '#services'
import { Photo, Pressable, radius } from '#shared'

type WorkTileProps = { work: Work; onPress: (id: string) => void }

/** A work from the bag, square, to hand over. */
export function WorkTile({ work, onPress }: WorkTileProps) {
  return (
    <Pressable
      label={`Offer ${work.title}`}
      onPress={() => onPress(work.id)}
      testId={`offer-${work.id}`}
      style={{ aspectRatio: '1', width: '100%', borderRadius: radius.sm, overflow: 'hidden' }}
    >
      <Photo src={work.small} alt="" color={work.color} />
    </Pressable>
  )
}
