import type { AppProps } from 'next/app'
import { QueryClientProvider } from '@tanstack/react-query'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import { queryClient } from '../shared/lib/queryClient'
import { PendingMessagesProvider } from '../shared/context/PendingMessagesContext'
import { ErrorBoundary } from '../shared/components/ErrorBoundary'
import '../styles/globals.css'

export const loggedUserId = getLoggedUserId()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <PendingMessagesProvider>
          <Component {...pageProps} />
        </PendingMessagesProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}