import { renderHook, waitFor, act } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { useSendMessage } from './useSendMessage'
import { usePendingMessages, PendingMessagesProvider } from '../../../shared/context/PendingMessagesContext'
import * as messagesApi from '../api/messagesApi'

jest.mock('../api/messagesApi')
const mockedSendMessage = messagesApi.sendMessage as jest.MockedFunction<
  typeof messagesApi.sendMessage
>

const CONVERSATION_ID = 1

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })

  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <PendingMessagesProvider>{children}</PendingMessagesProvider>
    </QueryClientProvider>
  )

  return { wrapper }
}

function renderSendAndPending() {
  const { wrapper } = createWrapper()

  return renderHook(
    () => ({
      send: useSendMessage(CONVERSATION_ID),
      pending: usePendingMessages(),
    }),
    { wrapper }
  )
}

describe('useSendMessage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('adds an optimistic pending message with status sending', async () => {
    mockedSendMessage.mockImplementation(() => new Promise(() => {}))

    const { result } = renderSendAndPending()

    act(() => {
      result.current.send.send('Hello')
    })

    await waitFor(() => {
      expect(result.current.pending.getPending(CONVERSATION_ID)).toHaveLength(1)
    })

    expect(result.current.pending.getPending(CONVERSATION_ID)[0]).toMatchObject({
      body: 'Hello',
      status: 'sending',
    })
  })

  it('marks the pending message as failed when the request fails', async () => {
    mockedSendMessage.mockRejectedValue(new Error('Network error'))

    const { result } = renderSendAndPending()

    act(() => {
      result.current.send.send('Hello')
    })

    await waitFor(() => {
      expect(result.current.pending.getPending(CONVERSATION_ID)[0]?.status).toBe('failed')
    })
  })

  it('removes the pending message on success', async () => {
    mockedSendMessage.mockResolvedValue({
      id: 99,
      conversationId: CONVERSATION_ID,
      authorId: 1,
      body: 'Hello',
      timestamp: 123,
    })

    const { result } = renderSendAndPending()

    act(() => {
      result.current.send.send('Hello')
    })

    await waitFor(() => {
      expect(result.current.pending.getPending(CONVERSATION_ID)).toHaveLength(0)
    })
  })
})