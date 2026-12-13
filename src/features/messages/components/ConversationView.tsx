import { useConversation } from '../../conversations/hooks/useConversation'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { getOtherParticipant } from '../../../shared/utils/getOtherParticipant'
import { formatLastMessageTime } from '../../../shared/utils/formatLastMessageTime'
import { Avatar } from '../../../shared/components/Avatar'
import { MessageList } from './MessageList'
import { MessageComposer } from './MessageComposer'

interface ConversationViewProps {
  conversationId: number
  onBack: () => void
}

export function ConversationView({ conversationId, onBack }: ConversationViewProps) {
  const { id: loggedUserId } = useLoggedUser()
  const conversation = useConversation(conversationId)

  if (!conversation) {
    return null
  }

  const partner = getOtherParticipant(conversation, loggedUserId)

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-[69px] items-center gap-3 border-b border-gray-200 px-4">
        <button
          type="button"
          onClick={onBack}
          className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-600 transition hover:bg-gray-100 md:hidden"
          aria-label="Back to the list"
        >
          ←
        </button>
        <Avatar id={partner.id} nickname={partner.nickname} size="sm" />
        <span className="font-medium text-gray-900">{partner.nickname} - You</span>
        <span className="ml-auto hidden text-sm text-gray-500 md:block">
          Last message {formatLastMessageTime(conversation.lastMessageTimestamp)}
        </span>
      </header>

      <MessageList conversationId={conversation.id} partnerNickname={partner.nickname} />

      <MessageComposer conversationId={conversation.id} />
    </div>
  )
}