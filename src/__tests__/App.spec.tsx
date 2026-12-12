import { render, screen } from '@testing-library/react'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import App from '../pages'

function renderWithClient(ui: React.ReactElement) {
  const client = new QueryClient()
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>)
}

describe('App', () => {
  it('renders the messages heading', () => {
    renderWithClient(<App />)
    expect(screen.getByText('Messages')).toBeInTheDocument()
  })
})