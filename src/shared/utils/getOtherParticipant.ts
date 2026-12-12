import type { Conversation } from '../../types/conversation'

export interface Participant {
  id: number
  nickname: string
}

export function getOtherParticipant(
  conversation: Conversation,
  loggedUserId: number
): Participant {
  const isLoggedUserSender = conversation.senderId === loggedUserId

  return isLoggedUserSender
    ? { id: conversation.recipientId, nickname: conversation.recipientNickname }
    : { id: conversation.senderId, nickname: conversation.senderNickname }
}