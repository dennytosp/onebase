import { palette, space, type } from '#shared'

type ReceiptFieldProps = {
  label: string
  value: string
  onChange: (text: string) => void
  placeholder: string
  prefix?: string
  error: string | null
  testId: string
  onSubmit?: () => void
}

/** A blank line on the receipt to write on, with its label typed above it. */
export function ReceiptField({
  label,
  value,
  onChange,
  placeholder,
  prefix,
  error,
  testId,
  onSubmit,
}: ReceiptFieldProps) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: space.xs }}>
      <span style={{ ...type.label, color: palette.muted }}>{label}</span>
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          minHeight: 48,
          borderBottom: `2px solid ${error ? palette.red : palette.ink}`,
        }}
      >
        {prefix ? (
          <span style={{ ...type.mono, fontSize: 18, color: palette.muted }}>{prefix}</span>
        ) : null}
        <input
          data-testid={testId}
          value={value}
          placeholder={placeholder}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint={onSubmit ? 'done' : 'next'}
          onChange={(event) => onChange(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && onSubmit) onSubmit()
          }}
          style={{
            ...type.mono,
            fontSize: 18,
            lineHeight: '26px',
            flex: 1,
            minWidth: 0,
            border: 0,
            padding: '10px 0',
            backgroundColor: 'transparent',
            color: palette.ink,
            outline: 'none',
          }}
        />
      </span>
      <span style={{ ...type.caption, color: palette.red, minHeight: 15 }}>{error ?? ''}</span>
    </label>
  )
}
