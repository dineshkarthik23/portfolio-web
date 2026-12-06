import { Component } from 'react'
import AppShell from '@/components/AppShell'

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? String(error) }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)',
            padding: '2rem',
            gap: '1rem',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '1.125rem', color: 'var(--danger)', margin: 0 }}>
            Application failed to render
          </p>
          <code style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: 560 }}>
            {this.state.message}
          </code>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '0.5rem',
              padding: '0.55rem 1.4rem',
              borderRadius: 4,
              border: '1px solid var(--border-strong)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <RootErrorBoundary>
      <AppShell />
    </RootErrorBoundary>
  )
}
