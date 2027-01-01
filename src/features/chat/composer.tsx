import { below, Icon, Pressable, palette, radius, space, type } from '#shared'
import { useComposer } from './use-composer'

type ComposerProps = {
  placeholder: string
  /** Returns whether the line went out. */
  onSend: (text: string) => boolean
  /** Opens the bag, to send a work instead of words. */
  onAttach: () => void
}

/** A strip of till paper above the keyboard: the field and the red send once there is something to send. */
export function Composer({ placeholder, onSend, onAttach }: ComposerProps) {
  const { draft, setDraft, ready, field, send } = useComposer(onSend)
  return (
    <div
      style={{
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: space.xs,
        padding: `${space.sm}px ${space.md}px ${below('bottom', space.sm)} ${space.sm}px`,
        backgroundColor: palette.paper,
        borderTop: `1px dashed ${palette.line}`,
      }}
    >
      <Pressable
        label="Send a work from your bag"
        onPress={onAttach}
        testId="attach-button"
        style={{
          width: 44,
          height: 44,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="bag" size={24} />
      </Pressable>
      <input
        ref={field}
        data-testid="composer-field"
        aria-label={placeholder}
        value={draft}
        placeholder={placeholder}
        enterKeyHint="send"
        autoComplete="off"
        onChange={(event) => setDraft(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key !== 'Enter') return
          event.preventDefault()
          send()
        }}
        style={{
          ...type.body,
          flex: 1,
          minWidth: 0,
          height: 44,
          boxSizing: 'border-box',
          padding: `0 ${space.md}px`,
          borderRadius: radius.md,
          border: `1px solid ${palette.line}`,
          backgroundColor: palette.ground,
          color: palette.ink,
          outline: 'none',
        }}
      />
      <Pressable
        label="Send"
        onPress={send}
        disabled={!ready}
        testId="composer-send"
        style={{
          width: 44,
          height: 44,
          flexShrink: 0,
          borderRadius: radius.md,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: ready ? palette.red : 'transparent',
          transitionProperty: 'background-color',
          transitionDuration: '160ms',
        }}
      >
        <Icon name="send" size={22} color={ready ? palette.onInk : palette.muted} />
      </Pressable>
    </div>
  )
}
