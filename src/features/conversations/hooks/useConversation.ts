import { useConversations } from './useConversations'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'

export function useConversation(conversationId: number | null) {
  const { id: loggedUserId } = useLoggedUser()
  const { data: conversations } = useConversations(loggedUserId)

  return conversations?.find((conversation) => conversation.id === conversationId) ?? null
}