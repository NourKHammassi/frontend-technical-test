import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
        if (this.state.hasError) {
      return (
        <div className="flex h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center">
          <span className="animate-bounce text-6xl" role="img" aria-label="Oops">
            🙈
          </span>
          <h1 className="text-2xl font-semibold text-gray-900">Oops, that&apos;s on us!</h1>
          <p className="max-w-sm text-gray-500">
            Something went wrong on our end. It&apos;s not you, it&apos;s us — give it another try.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-full bg-brand px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand-dark hover:shadow-md active:scale-95"
          >
           Let&apos;s try again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}