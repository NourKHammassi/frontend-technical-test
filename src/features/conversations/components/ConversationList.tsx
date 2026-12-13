import { useConversations } from '../hooks/useConversations'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { VirtualizedConversations } from './VirtualizedConversations'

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
    <VirtualizedConversations
      conversations={conversations}
      selectedId={selectedId}
      onSelect={onSelect}
    />
  )
}