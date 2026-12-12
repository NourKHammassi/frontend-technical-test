import { useState } from 'react'
import Head from 'next/head'
import { ConversationList } from '../features/conversations/components/ConversationList'

export default function Home() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <>
      <Head>
        <title>Messagerie – leboncoin</title>
      </Head>

      <div className="flex h-screen bg-white">
        <aside
          className={`flex w-full flex-col border-r border-gray-200 md:w-[340px] ${
            selectedId !== null ? 'hidden md:flex' : 'flex'
          }`}
        >
          <header className="border-b border-gray-200 p-4">
            <h1 className="text-xl font-semibold text-gray-900">Messages</h1>
          </header>
          <div className="flex-1 overflow-y-auto">
            <ConversationList selectedId={selectedId} onSelect={setSelectedId} />
          </div>
        </aside>

        <section
          className={`flex-1 flex-col ${selectedId !== null ? 'flex' : 'hidden md:flex'}`}
        >
          {selectedId === null ? (
            <div className="flex h-full items-center justify-center text-gray-400">
              Sélectionnez une conversation
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              Conversation {selectedId} (les messages arrivent bientôt)
            </div>
          )}
        </section>
      </div>
    </>
  )
}