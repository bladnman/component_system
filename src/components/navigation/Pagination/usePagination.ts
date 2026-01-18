import { cn } from '@/utils/cn'

const contentStyles = cn('flex flex-row items-center gap-[var(--spacing-1)]')

const itemStyles = cn('')

const linkStyles = cn(
  'inline-flex items-center justify-center whitespace-nowrap',
  'min-w-[var(--spacing-10)] h-10',
  'rounded-[var(--radius-md)]',
  'text-[var(--text-sm)] font-[var(--font-medium)]',
  'transition-colors duration-[var(--transition-normal)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]',
  'disabled:pointer-events-none disabled:opacity-50',
  'hover:bg-[var(--color-surface-tertiary)]'
)

const linkActiveStyles = cn(
  'bg-[var(--color-primary)] text-[var(--color-text-inverse)]',
  'hover:bg-[var(--color-primary-hover)]'
)

const navButtonStyles = cn(
  'gap-[var(--spacing-1)] px-[var(--spacing-2-5)]'
)

const ellipsisStyles = cn(
  'flex h-10 w-10 items-center justify-center',
  'text-[var(--color-text-muted)]'
)

export function usePagination() {
  return {
    contentStyles,
    itemStyles,
    linkStyles,
    linkActiveStyles,
    navButtonStyles,
    ellipsisStyles,
  }
}
