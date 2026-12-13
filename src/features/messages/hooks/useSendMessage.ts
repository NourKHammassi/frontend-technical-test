import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sendMessage } from '../api/messagesApi'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { usePendingMessages } from '../../../shared/context/PendingMessagesContext'
import type { Message, OptimisticMessage } from '../../../types/message'

export function useSendMessage(conversationId: number) {
    const queryClient = useQueryClient()
    const { id: loggedUserId } = useLoggedUser()
    const { addPending, updateStatus, removePending } = usePendingMessages()
    const queryKey = ['messages', conversationId]

    const mutation = useMutation({
        retry: false,
        mutationFn: ({ body }: { id: number; body: string }) =>
            sendMessage(conversationId, loggedUserId, body),

        onMutate: ({ id, body }: { id: number; body: string }) => {
            const optimisticMessage: OptimisticMessage = {
                id,
                conversationId,
                authorId: loggedUserId,
                body,
                timestamp: Math.floor(Date.now() / 1000),
                status: 'sending',
            }

            addPending(optimisticMessage)
        },

        onError: (_error, { id }) => {
            updateStatus(conversationId, id, 'failed')
        },

        onSuccess: (createdMessage: Message, { id }) => {
            queryClient.setQueryData<Message[]>(queryKey, (old = []) => [...old, createdMessage])
            removePending(conversationId, id)
        },
    })

    const send = (body: string) => {
        mutation.mutate({ id: Date.now(), body })
    }

    const retry = (failedId: number, body: string) => {
        removePending(conversationId, failedId)
        mutation.mutate({ id: Date.now(), body })
    }

    return { ...mutation, send, retry }
}