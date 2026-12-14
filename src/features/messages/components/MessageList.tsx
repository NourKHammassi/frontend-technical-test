import { useMemo } from 'react'
import { useMessages } from '../hooks/useMessages'
import { useSendMessage } from '../hooks/useSendMessage'
import { usePendingMessages } from '../../../shared/context/PendingMessagesContext'
import { VirtualizedMessages } from './VirtualizedMessages'

interface MessageListProps {
  conversationId: number
  partnerNickname: string
}

export function MessageList({ conversationId, partnerNickname }: MessageListProps) {
  const { data: serverMessages, isLoading, isError, refetch } = useMessages(conversationId)
  const { retry } = useSendMessage(conversationId)
  const { getPending } = usePendingMessages()

  const pendingMessages = getPending(conversationId)
  const messages = useMemo(
    () => (serverMessages ? [...serverMessages, ...pendingMessages] : undefined),
    [serverMessages, pendingMessages]
  )

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center text-gray-500">
        Loading messages…
      </div>
    )
  }

  if (isError && !serverMessages) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2">
        <p className="text-red-600">Unable to load messages.</p>
        <button type="button" onClick={() => refetch()} className="text-brand underline">
          Retry
        </button>
      </div>
    )
  }

  const hasConnectionIssue = isError && Boolean(serverMessages)

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {hasConnectionIssue && (
        <div
          role="alert"
          className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-700"
        >
          Connection lost. Reconnecting…
        </div>
      )}

      {!messages || messages.length === 0 ? (
        <div className="flex flex-1 items-center justify-center text-gray-400">
          No messages yet. Start the conversation!
        </div>
      ) : (
        <VirtualizedMessages
          messages={messages}
          partnerNickname={partnerNickname}
          onRetry={retry}
        />
      )}
    </div>
  )
}