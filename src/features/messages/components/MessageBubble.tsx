import type { OptimisticMessage } from '../../../types/message'

interface MessageBubbleProps {
  message: OptimisticMessage
  isMine: boolean
  authorNickname: string
  onRetry: (failedId: number, body: string) => void
}

export function MessageBubble({ message, isMine, authorNickname, onRetry }: MessageBubbleProps) {
  const isSending = message.status === 'sending'
  const isFailed = message.status === 'failed'

  return (
    <div className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
      {!isMine && (
        <span className="mb-1 ml-1 text-xs text-gray-400">{authorNickname}</span>
      )}
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
          isMine
            ? 'rounded-br-md bg-brand text-white'
            : 'rounded-bl-md bg-gray-100 text-gray-900'
        } ${isSending ? 'opacity-60' : ''}`}
      >
        {message.body}
      </div>

      {isSending && (
        <span role="status" className="mr-1 mt-1 text-xs text-gray-400">
          Envoi…
        </span>
      )}

      {isFailed && (
        <span role="alert" className="mr-1 mt-1 text-xs text-red-500">
            Échec de l&apos;envoi.{' '}
            <button
            type="button"
            onClick={() => onRetry(message.id, message.body)}
            className="font-medium underline hover:text-red-600"
          >
            Réessayer
          </button>
        </span>
      )}
    </div>
  )
}