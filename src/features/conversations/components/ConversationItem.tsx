import type { Conversation } from '../../../types/conversation'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { getOtherParticipant } from '../../../shared/utils/getOtherParticipant'
import { Avatar } from '../../../shared/components/Avatar'

interface ConversationItemProps {
  conversation: Conversation
  isSelected: boolean
  onSelect: (conversationId: number) => void
}

export function ConversationItem({ conversation, isSelected, onSelect }: ConversationItemProps) {
  const { id: loggedUserId } = useLoggedUser()
  const other = getOtherParticipant(conversation, loggedUserId)

  // API timestamps are in seconds; JS Date expects milliseconds
  const lastMessageDate = new Date(conversation.lastMessageTimestamp * 1000)
    .toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })

  return (
    <button
      type="button"
      onClick={() => onSelect(conversation.id)}
      className={`flex w-full items-center gap-3 rounded-xl border bg-white p-4 text-left transition ${
        isSelected
          ? 'border-brand ring-1 ring-brand'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
      }`}
    >
      <Avatar id={other.id} nickname={other.nickname} />

      <span className="flex flex-col">
        <span className="font-medium text-gray-900">{other.nickname}</span>
        <span className="text-sm text-gray-500">{lastMessageDate}</span>
      </span>
    </button>
  )
}