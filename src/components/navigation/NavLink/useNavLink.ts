import { useMemo } from 'react'
import { cn } from '@/utils/cn'

const baseStyles = cn(
  'inline-flex items-center gap-[var(--gap-sm)]',
  'px-[var(--spacing-3)] py-[var(--spacing-2)]',
  'rounded-[var(--radius-md)]',
  'text-[var(--text-sm)] font-[var(--font-medium)]',
  'text-[var(--color-text-secondary)]',
  'transition-colors duration-[var(--transition-normal)]',
  'hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-tertiary)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]'
)

const activeStyles = cn(
  'text-[var(--color-primary)] bg-[var(--color-primary-light)]',
  'hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]'
)

interface UseNavLinkOptions {
  isActive?: boolean
  className?: string
}

export function useNavLink({ isActive = false, className }: UseNavLinkOptions) {
  const navLinkClasses = useMemo(() => {
    return cn(baseStyles, isActive && activeStyles, className)
  }, [isActive, className])

  return { navLinkClasses }
}
