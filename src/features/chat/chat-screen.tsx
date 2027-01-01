import { Page, palette, type } from '#shared'
import { ThreadRow } from './thread-row'
import { useChatScreen } from './use-chat-screen'

export function ChatScreen() {
  const screen = useChatScreen()
  return (
    <Page
      tab="chat"
      title={screen.title}
      testId="chat-screen"
      aside={
        screen.unread > 0 ? (
          <span style={{ ...type.label, color: palette.red, paddingBottom: 4 }}>
            {screen.unread} NEW
          </span>
        ) : null
      }
    >
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {screen.rows.map((row) => (
          <li key={row.id}>
            <ThreadRow row={row} onOpen={screen.open} />
          </li>
        ))}
      </ul>
    </Page>
  )
}
