import * as UI from 'one/ui'
import { palette, space } from '#shared'
import { AttachSheet } from './attach-sheet'
import { Composer } from './composer'
import { MessageGroup } from './message-group'
import { ThreadBar } from './thread-bar'
import { ThreadGone } from './thread-gone'
import { TypingBubble } from './typing-bubble'
import { useThreadScreen } from './use-thread-screen'

export function ThreadScreen() {
  const screen = useThreadScreen()
  if (!screen.found) return <ThreadGone onBack={screen.back} />
  return (
    <main
      data-testid="thread-screen"
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: palette.ground,
        overflow: 'hidden',
      }}
    >
      <ThreadBar
        title={screen.title}
        handle={screen.handle}
        club={screen.club}
        onBack={screen.back}
      />
      <div
        motion={{ translateY: screen.lift }}
        style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
      >
        <UI.VirtualList
          items={screen.rows}
          itemKey={(row) => row.key}
          estimatedRowHeight={72}
          followEnd
          keyboardDismissMode="interactive"
          style={{ flex: 1, minHeight: 0 }}
          contentStyle={{ paddingTop: space.sm, paddingBottom: space.sm }}
          renderItem={(row) =>
            'typing' in row ? (
              <TypingBubble author={screen.title} />
            ) : (
              <MessageGroup
                from={row.from}
                stamp={row.stamp}
                lines={row.lines}
                author={row.from === 'me' ? screen.me : screen.title}
                workFor={screen.workFor}
                fresh={screen.fresh}
              />
            )
          }
        />
        <Composer
          placeholder={screen.placeholder}
          onSend={screen.submit}
          onAttach={screen.attach.show}
        />
      </div>
      <AttachSheet
        open={screen.attach.open}
        works={screen.attach.works}
        onOpenChange={screen.attach.setOpen}
        onPick={screen.attach.pick}
        onBrowse={screen.attach.browse}
      />
    </main>
  )
}
