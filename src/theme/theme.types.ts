export type Theme = 'light' | 'dark' | 'brand-a'

export interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

export const THEMES: Theme[] = ['light', 'dark', 'brand-a']

export const THEME_LABELS: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  'brand-a': 'Brand A',
}
