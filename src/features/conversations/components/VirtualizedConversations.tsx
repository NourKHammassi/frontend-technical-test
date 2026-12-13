import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { ConversationItem } from './ConversationItem'
import type { Conversation } from '../../../types/conversation'

interface VirtualizedConversationsProps {
  conversations: Conversation[]
  selectedId: number | null
  onSelect: (conversationId: number) => void
}

export function VirtualizedConversations({
  conversations,
  selectedId,
  onSelect,
}: VirtualizedConversationsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: conversations.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 92,
    overscan: 5,
  })

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
      <div
        role="list"
        className="relative w-full"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const conversation = conversations[virtualItem.index]

          return (
            <div
              key={conversation.id}
              role="listitem"
              ref={virtualizer.measureElement}
              data-index={virtualItem.index}
              className="absolute left-0 w-full pb-2"
              style={{ transform: `translateY(${virtualItem.start}px)` }}
            >
              <ConversationItem
                conversation={conversation}
                isSelected={conversation.id === selectedId}
                onSelect={onSelect}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}