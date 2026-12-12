import { useEffect, useRef } from 'react'
import { useMessages } from '../hooks/useMessages'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { MessageBubble } from './MessageBubble'

interface MessageListProps {
  conversationId: number
  partnerNickname: string
}

export function MessageList({ conversationId, partnerNickname }: MessageListProps) {
  const { id: loggedUserId } = useLoggedUser()
  const { data: messages, isLoading, isError, refetch } = useMessages(conversationId)
  const bottomRef = useRef<HTMLDivElement>(null)

// Scroll to the latest message whenever the conversation's messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (isLoading) {
    return <p className="p-4 text-gray-500">Chargement des messages…</p>
  }

  if (isError) {
    return (
      <div className="p-4">
        <p className="text-red-600">Impossible de charger les messages.</p>
        <button type="button" onClick={() => refetch()} className="mt-2 text-brand underline">
          Réessayer
        </button>
      </div>
    )
  }

  if (!messages || messages.length === 0) {
    return <p className="p-4 text-gray-400">Aucun message. Démarrez la conversation !</p>
  }

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          isMine={message.authorId === loggedUserId}
          authorNickname={partnerNickname}
        />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}