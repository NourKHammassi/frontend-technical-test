import { apiClient } from '../../../shared/lib/apiClient'
import type { Message } from '../../../types/message'

export async function getMessages(conversationId: number): Promise<Message[]> {
  const { data } = await apiClient.get<Message[]>(`/messages/${conversationId}`)
  return data
}

export async function sendMessage(
  conversationId: number,
  authorId: number,
  body: string
): Promise<Message> {
  const { data } = await apiClient.post<Message>(`/messages/${conversationId}`, {
    conversationId,
    authorId,
    body,
    timestamp: Math.floor(Date.now() / 1000),
  })
  return data
}