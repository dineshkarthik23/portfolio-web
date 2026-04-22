import AppShell from '@/components/AppShell'
import { useTheme } from '@/hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <AppShell theme={theme} onToggleTheme={toggleTheme} />
  )
}

export default App
