import { apiClient } from '../../../shared/lib/apiClient'
import type { Message } from '../../../types/message'

export async function getMessages(conversationId: number): Promise<Message[]> {
  const { data } = await apiClient.get<Message[]>(`/messages/${conversationId}`)
  return data
}