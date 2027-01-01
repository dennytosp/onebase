import { Page, palette, type } from '#shared'
import { DropCard } from './drop-card'
import { DropSheet } from './drop-sheet'
import { EmptyDrops } from './empty-drops'
import { useDropsScreen } from './use-drops-screen'

export function DropsScreen() {
  const screen = useDropsScreen()
  return (
    <Page
      tab="drops"
      title={screen.title}
      testId="drops"
      aside={
        <span
          data-testid="drops-set"
          style={{ ...type.label, color: palette.red, paddingBottom: 6, flexShrink: 0 }}
        >
          {screen.aside}
        </span>
      }
    >
      {screen.cards.length === 0 ? <EmptyDrops /> : null}
      {screen.cards.map((card) => (
        <DropCard
          key={card.drop.id}
          card={card}
          onOpen={() => screen.onOpen(card.drop.id)}
          onRemind={() => screen.onRemind(card.drop.id)}
        />
      ))}
      <DropSheet {...screen.sheet} onRemind={screen.onRemind} />
    </Page>
  )
}
