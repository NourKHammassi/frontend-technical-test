import { useState } from 'react'
import { useUsers } from '../hooks/useUsers'
import { useLoggedUser } from '../../../shared/hooks/useLoggedUser'
import { useModalA11y } from '../../../shared/hooks/useModalA11y'
import { Avatar } from '../../../shared/components/Avatar'
import type { User } from '../../../types/user'

interface NewConversationModalProps {
  onClose: () => void
  onSelectUser: (user: User) => void
  isCreating: boolean
}

export function NewConversationModal({ onClose, onSelectUser, isCreating }: NewConversationModalProps) {
  const { id: loggedUserId } = useLoggedUser()
  const { data: users, isLoading, isError } = useUsers()
  const [search, setSearch] = useState('')
  const containerRef = useModalA11y(onClose)

  const otherUsers = (users ?? []).filter((user) => user.id !== loggedUserId)
  const filteredUsers = otherUsers.filter((user) =>
    user.nickname.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch bg-black/40 md:items-center md:justify-center"
      onClick={onClose}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="New conversation"
        className="flex w-full flex-col bg-white md:h-[70vh] md:max-h-[560px] md:w-[450px] md:rounded-2xl md:shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex h-[69px] flex-none items-center gap-3 border-b border-gray-200 px-4">
          <button
            type="button"
            onClick={onClose}
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-600 transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Close"
          >
            ×
          </button>
          <span className="font-medium text-gray-900">New message</span>
        </header>

        <div className="flex-none p-4">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search for a person…"
            aria-label="Search for a person"
            className="w-full rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-brand focus:outline-none"
          />
        </div>

        <div className="relative flex-1 overflow-y-auto">
          {isCreating && (
            <div
              className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 text-sm text-gray-500"
              role="status"
            >
              Creating conversation…
            </div>
          )}

          {isLoading && <p className="p-4 text-gray-500">Loading users…</p>}

          {isError && <p className="p-4 text-red-600">Unable to load users.</p>}

          {!isLoading && !isError && filteredUsers.length === 0 && (
            <p className="p-4 text-gray-400">No user found.</p>
          )}

          <ul>
            {filteredUsers.map((user) => (
              <li key={user.id}>
                <button
                  type="button"
                  onClick={() => onSelectUser(user)}
                  disabled={isCreating}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-gray-50 focus:outline-none focus-visible:bg-gray-50 disabled:opacity-50"
                >
                  <Avatar id={user.id} nickname={user.nickname} size="sm" />
                  <span className="font-medium text-gray-900">{user.nickname}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}