import { Component } from 'react'
import AppShell from '@/components/AppShell'
import { useTheme } from '@/hooks/useTheme'

// Root error boundary — last-resort catch so the page never shows pure white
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
            background: '#0b0f1a',
            color: '#94a3b8',
            fontFamily: 'monospace',
            padding: '2rem',
            gap: '1rem',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '1.25rem', color: '#f87171' }}>⚠ App failed to render</p>
          <code style={{ fontSize: '0.8rem', color: '#64748b', maxWidth: 600 }}>
            {this.state.message}
          </code>
          <button
            onClick={() => window.location.reload()}
            style={{ marginTop: '1rem', padding: '0.5rem 1.5rem', borderRadius: 999, border: '1px solid #334155', background: 'transparent', color: '#94a3b8', cursor: 'pointer' }}
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function AppInner() {
  const { theme, toggleTheme } = useTheme()
  return <AppShell theme={theme} onToggleTheme={toggleTheme} />
}

export default function App() {
  return (
    <RootErrorBoundary>
      <AppInner />
    </RootErrorBoundary>
  )
}
