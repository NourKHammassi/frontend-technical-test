import { useState } from 'react'
import Head from 'next/head'
import { ConversationList } from '../features/conversations/components/ConversationList'
import { ConversationView } from '../features/messages/components/ConversationView'
import { NewConversationModal } from '../features/conversations/components/NewConversationModal'
import { useConversations } from '../features/conversations/hooks/useConversations'
import { useCreateConversation } from '../features/conversations/hooks/useCreateConversation'
import { useUsers } from '../features/conversations/hooks/useUsers'
import { useLoggedUser } from '../shared/hooks/useLoggedUser'
import { getOtherParticipant } from '../shared/utils/getOtherParticipant'
import type { User } from '../types/user'

export default function Home() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { id: loggedUserId } = useLoggedUser()
  const { data: conversations } = useConversations(loggedUserId)
  const { data: users } = useUsers()
  const { mutate: createConversation, isPending: isCreating } = useCreateConversation()

  const handleSelectUser = (recipient: User) => {
    const existing = conversations?.find(
      (conversation) => getOtherParticipant(conversation, loggedUserId).id === recipient.id
    )

    if (existing) {
      setSelectedId(existing.id)
      setIsModalOpen(false)
      return
    }

    const me = users?.find((user) => user.id === loggedUserId)

    createConversation(
      {
        senderId: loggedUserId,
        senderNickname: me?.nickname ?? '',
        recipientId: recipient.id,
        recipientNickname: recipient.nickname,
      },
      {
        onSuccess: ({ id }) => {
          setSelectedId(id)
          setIsModalOpen(false)
        },
      }
    )
  }

  return (
    <>
      <Head>
        <title>Messagerie – leboncoin</title>
      </Head>

      <main className="flex h-screen bg-white">
        <aside
          className={`flex w-full flex-col border-r border-gray-200 md:w-[340px] ${
            selectedId !== null ? 'hidden md:flex' : 'flex'
          }`}
        >
          <header className="flex h-[69px] items-center justify-between border-b border-gray-200 px-4">
            <h1 className="text-xl font-semibold text-gray-900">Messages</h1>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-brand transition hover:bg-gray-100"
              aria-label="New message"
            >
              +
            </button>
          </header>
          <div className="flex flex-1 flex-col overflow-hidden">
            <ConversationList selectedId={selectedId} onSelect={setSelectedId} />
          </div>
        </aside>

        <section
          className={`flex-1 flex-col ${selectedId !== null ? 'flex' : 'hidden md:flex'}`}
        >
          {selectedId !== null ? (
            <ConversationView conversationId={selectedId} onBack={() => setSelectedId(null)} />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              Sélectionnez une conversation
            </div>
          )}
        </section>
      </main>

      {isModalOpen && (
        <NewConversationModal
          onClose={() => setIsModalOpen(false)}
          onSelectUser={handleSelectUser}
          isCreating={isCreating}
        />
      )}
    </>
  )
}