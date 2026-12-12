import type { Message } from '../../../types/message'

interface MessageBubbleProps {
  message: Message
  isMine: boolean
  authorNickname: string
}

export function MessageBubble({ message, isMine, authorNickname }: MessageBubbleProps) {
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
        }`}
      >
        {message.body}
      </div>
    </div>
  )
}