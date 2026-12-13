import { useQuery } from '@tanstack/react-query'
import { getMessages } from '../api/messagesApi'

export function useMessages(conversationId: number | null) {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => getMessages(conversationId as number),
    enabled: conversationId !== null,
    staleTime: 0,
    refetchInterval: 5000,
  })
}