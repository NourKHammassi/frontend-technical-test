export interface Message {
  id: number
  conversationId: number
  authorId: number
  timestamp: number
  body: string
}

export type MessageStatus = 'sending' | 'sent' | 'failed'

export interface OptimisticMessage extends Message {
  status?: MessageStatus
}