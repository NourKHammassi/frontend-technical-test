import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { OptimisticMessage } from '../../types/message'

interface PendingMessagesContextValue {
  getPending: (conversationId: number) => OptimisticMessage[]
  addPending: (message: OptimisticMessage) => void
  updateStatus: (conversationId: number, messageId: number, status: OptimisticMessage['status']) => void
  removePending: (conversationId: number, messageId: number) => void
}

const PendingMessagesContext = createContext<PendingMessagesContextValue | null>(null)

export function PendingMessagesProvider({ children }: { children: ReactNode }) {
  const [pendingByConversation, setPendingByConversation] = useState<
    Record<number, OptimisticMessage[]>
  >({})

  const getPending = useCallback(
    (conversationId: number) => pendingByConversation[conversationId] ?? [],
    [pendingByConversation]
  )

  const addPending = useCallback((message: OptimisticMessage) => {
    setPendingByConversation((current) => ({
      ...current,
      [message.conversationId]: [...(current[message.conversationId] ?? []), message],
    }))
  }, [])

  const updateStatus = useCallback(
    (conversationId: number, messageId: number, status: OptimisticMessage['status']) => {
      setPendingByConversation((current) => ({
        ...current,
        [conversationId]: (current[conversationId] ?? []).map((message) =>
          message.id === messageId ? { ...message, status } : message
        ),
      }))
    },
    []
  )

  const removePending = useCallback((conversationId: number, messageId: number) => {
    setPendingByConversation((current) => ({
      ...current,
      [conversationId]: (current[conversationId] ?? []).filter((message) => message.id !== messageId),
    }))
  }, [])

  return (
    <PendingMessagesContext.Provider
      value={{ getPending, addPending, updateStatus, removePending }}
    >
      {children}
    </PendingMessagesContext.Provider>
  )
}

export function usePendingMessages() {
  const context = useContext(PendingMessagesContext)

  if (!context) {
    throw new Error('usePendingMessages must be used within a PendingMessagesProvider')
  }

  return context
}