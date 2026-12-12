import { apiClient } from '../../../shared/lib/apiClient'
import type { Conversation } from '../../../types/conversation'

export async function getConversations(userId: number): Promise<Conversation[]> {
  const { data } = await apiClient.get<Conversation[]>(`/conversations/${userId}`)
  return data
}