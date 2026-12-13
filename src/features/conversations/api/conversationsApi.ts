import { apiClient } from '../../../shared/lib/apiClient'
import type { Conversation } from '../../../types/conversation'

export async function getConversations(userId: number): Promise<Conversation[]> {
  const { data } = await apiClient.get<Conversation[]>(`/conversations/${userId}`)
  return data
}

interface CreateConversationPayload {
  senderId: number
  senderNickname: string
  recipientId: number
  recipientNickname: string
}

export async function createConversation(
  payload: CreateConversationPayload
): Promise<{ id: number }> {
  const { data } = await apiClient.post<{ id: number }>(`/conversations/${payload.senderId}`, {
    ...payload,
    lastMessageTimestamp: Math.floor(Date.now() / 1000),
  })
  return data
}