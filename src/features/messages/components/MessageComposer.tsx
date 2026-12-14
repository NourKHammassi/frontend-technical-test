import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSendMessage } from '../hooks/useSendMessage'

interface MessageComposerProps {
  conversationId: number
}

export function MessageComposer({ conversationId }: MessageComposerProps) {
  const [draft, setDraft] = useState('')
  const { send } = useSendMessage(conversationId)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    const trimmed = draft.trim()
    if (!trimmed) {
      return
    }

    send(trimmed)
    setDraft('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-gray-200 p-4">
      <input
        type="text"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Type a message…"
        aria-label="Type a message"
        className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-brand focus:outline-none"
      />
      <button
        type="submit"
        disabled={!draft.trim()}
        className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-40"
      >
        Send
      </button>
    </form>
  )
}