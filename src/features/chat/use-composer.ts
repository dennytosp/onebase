import { useRef, useState } from 'react'

/** The draft being written. Sending clears it and keeps the field focused for the next line. */
export function useComposer(onSend: (text: string) => boolean) {
  const [draft, setDraft] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const ready = draft.trim().length > 0
  const send = () => {
    if (ready && onSend(draft)) setDraft('')
    field.current?.focus()
  }
  return { draft, setDraft, ready, field, send }
}
