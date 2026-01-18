import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react'
import type { Theme, ThemeContextValue } from './theme.types'

const STORAGE_KEY = 'design-system-theme'
const DEFAULT_THEME: Theme = 'light'

export const ThemeContext = createContext<ThemeContextValue | null>(null)

interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
}

export function ThemeProvider({ children, defaultTheme }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return defaultTheme ?? DEFAULT_THEME
    }
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && isValidTheme(stored)) {
      return stored
    }
    return defaultTheme ?? DEFAULT_THEME
  })

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem(STORAGE_KEY, newTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const nextTheme = current === 'light' ? 'dark' : 'light'
      localStorage.setItem(STORAGE_KEY, nextTheme)
      return nextTheme
    })
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function isValidTheme(value: string): value is Theme {
  return ['light', 'dark', 'brand-a'].includes(value)
}
