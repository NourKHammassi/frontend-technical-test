import type { Conversation } from '../../../types/conversation'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { getOtherParticipant } from '../../../shared/utils/getOtherParticipant'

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
            className={`flex w-full items-center gap-3 rounded-xl border bg-white p-4 text-left shadow-sm transition hover:shadow-md ${isSelected ? 'border-brand ring-1 ring-brand' : 'border-gray-100'
                }`}
        >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lg font-semibold text-white">
                {other.nickname.charAt(0).toUpperCase()}
            </span>

            <span className="flex flex-col">
                <span className="font-medium text-gray-900">{other.nickname}</span>
                <span className="text-sm text-gray-500">{lastMessageDate}</span>
            </span>
        </button>
    )
}