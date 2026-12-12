import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2, // retry failed requests twice before surfacing an error (shaky servers)
      staleTime: 30_000, // data stays fresh 30s, so switching conversations doesn't refetch
    },
  },
})