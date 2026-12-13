import { useEffect, useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { MessageBubble } from './MessageBubble'
import type { OptimisticMessage } from '../../../types/message'

interface VirtualizedMessagesProps {
  messages: OptimisticMessage[]
  partnerNickname: string
  onRetry: (failedId: number, body: string) => void
}

export function VirtualizedMessages({ messages, partnerNickname, onRetry }: VirtualizedMessagesProps) {
  const { id: loggedUserId } = useLoggedUser()
  const scrollRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: messages.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 64,
    overscan: 8,
  })

  // Scroll to the latest message whenever the conversation's messages change
  useEffect(() => {
    if (messages.length > 0) {
      virtualizer.scrollToIndex(messages.length - 1, { align: 'end' })
    }
  }, [messages.length, virtualizer])

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
      <div
        role="list"
        className="relative w-full"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const message = messages[virtualItem.index]

          return (
            <div
              key={message.id}
              role="listitem"
              ref={virtualizer.measureElement}
              data-index={virtualItem.index}
              className="absolute left-0 w-full pb-3"
              style={{ transform: `translateY(${virtualItem.start}px)` }}
            >
              <MessageBubble
                message={message}
                isMine={message.authorId === loggedUserId}
                authorNickname={partnerNickname}
                onRetry={onRetry}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}