import { useTheme } from '@/theme/useTheme'
import { THEMES, THEME_LABELS, type Theme } from '@/theme/theme.types'
import { APP_NAME } from '@/config/constants'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/forms/Select/Select'

interface HeaderProps {
  onToggleSidebar: () => void
  onToggleSidebarCollapsed: () => void
  sidebarCollapsed: boolean
}

export function Header({ onToggleSidebar, onToggleSidebarCollapsed, sidebarCollapsed }: HeaderProps) {
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--spacing-6)]">
      <div className="flex items-center gap-[var(--gap-md)]">
        {/* Mobile hamburger menu */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded-[var(--radius-md)] p-[var(--spacing-2)] hover:bg-[var(--color-surface-tertiary)] transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <svg
            className="h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
        {/* Desktop collapse toggle */}
        <button
          type="button"
          onClick={onToggleSidebarCollapsed}
          className="hidden lg:flex rounded-[var(--radius-md)] p-[var(--spacing-2)] hover:bg-[var(--color-surface-tertiary)] transition-colors"
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg
            className={`h-5 w-5 transition-transform duration-[var(--transition-normal)] ${sidebarCollapsed ? 'rotate-180' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M9 3v18" />
            <path d="m14 9-3 3 3 3" />
          </svg>
        </button>
        <div className="flex items-center gap-[var(--gap-sm)]">
          <svg
            className="h-8 w-8 text-[var(--color-primary)]"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="8" fill="currentColor" fillOpacity="0.1" />
            <path
              d="M8 12h16M8 16h12M8 20h8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h1 className="text-[var(--text-lg)] font-[var(--font-semibold)] text-[var(--color-text-primary)]">
            {APP_NAME}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-[var(--gap-md)]">
        <div className="w-[140px]">
          <Select value={theme} onValueChange={(value) => setTheme(value as Theme)}>
            <SelectTrigger>
              <SelectValue placeholder="Select theme" />
            </SelectTrigger>
            <SelectContent>
              {THEMES.map((t) => (
                <SelectItem key={t} value={t}>
                  {THEME_LABELS[t]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  )
}
