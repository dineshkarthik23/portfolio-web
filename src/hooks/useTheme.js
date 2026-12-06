import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage access errors
  }
  return document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const transitionTimerRef = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark')
    } else {
      root.removeAttribute('data-theme')
    }

    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#181B18' : '#F7F5F0')
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignore storage write errors
    }
  }, [theme])

  useEffect(() => () => {
    clearTimeout(transitionTimerRef.current)
  }, [])

  const toggleTheme = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-transitioning')
    clearTimeout(transitionTimerRef.current)

    // Ensure transition class is active before toggling data-theme
    requestAnimationFrame(() => {
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
      transitionTimerRef.current = setTimeout(() => {
        root.classList.remove('theme-transitioning')
      }, 500)
    })
  }, [])

  return { theme, toggleTheme }
}
