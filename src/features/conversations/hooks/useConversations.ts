import { useQuery } from '@tanstack/react-query'
import { getConversations } from '../api/conversationsApi'

export function useConversations(userId: number) {
  return useQuery({
    queryKey: ['conversations', userId],
    queryFn: () => getConversations(userId),
  })
}