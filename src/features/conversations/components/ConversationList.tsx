import { useConversations } from '../hooks/useConversations'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { ConversationItem } from './ConversationItem'

interface ConversationListProps {
  selectedId: number | null
  onSelect: (conversationId: number) => void
}

export function ConversationList({ selectedId, onSelect }: ConversationListProps) {
  const { id: loggedUserId } = useLoggedUser()
  const { data: conversations, isLoading, isError, refetch } = useConversations(loggedUserId)

  if (isLoading) {
    return <p className="p-4 text-gray-500">Chargement des conversations…</p>
  }

  if (isError && !conversations) {
    return (
      <div className="p-4">
        <p className="text-red-600">Impossible de charger les conversations.</p>
        <button type="button" onClick={() => refetch()} className="mt-2 text-brand underline">
          Réessayer
        </button>
      </div>
    )
  }

  if (!conversations || conversations.length === 0) {
    return <p className="p-4 text-gray-500">Aucune conversation.</p>
  }

  return (
    <ul className="flex flex-col gap-2 p-4">
      {conversations.map((conversation) => (
        <li key={conversation.id}>
          <ConversationItem
            conversation={conversation}
            isSelected={conversation.id === selectedId}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  )
}