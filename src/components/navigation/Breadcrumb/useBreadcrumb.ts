import { cn } from '@/utils/cn'

const listStyles = cn(
  'flex flex-wrap items-center gap-[var(--spacing-1-5)]',
  'text-[var(--text-sm)] text-[var(--color-text-secondary)]'
)

const itemStyles = cn('inline-flex items-center gap-[var(--spacing-1-5)]')

const linkStyles = cn(
  'transition-colors duration-[var(--transition-normal)]',
  'hover:text-[var(--color-text-primary)]'
)

const separatorStyles = cn('text-[var(--color-text-muted)]')

const pageStyles = cn(
  'font-[var(--font-normal)] text-[var(--color-text-primary)]'
)

export function useBreadcrumb() {
  return {
    listStyles,
    itemStyles,
    linkStyles,
    separatorStyles,
    pageStyles,
  }
}
