import { cn } from '@/utils/cn'

const contentStyles = cn(
  'z-50 min-w-[8rem] overflow-hidden',
  'rounded-[var(--radius-lg)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'p-[var(--spacing-1)]',
  'shadow-[var(--shadow-dropdown)]',
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
  'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
  'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2'
)

const itemStyles = cn(
  'relative flex cursor-pointer select-none items-center gap-[var(--gap-sm)]',
  'rounded-[var(--radius-sm)]',
  'px-[var(--spacing-2)] py-[var(--spacing-1-5)]',
  'text-[var(--text-sm)]',
  'outline-none',
  'transition-colors duration-[var(--transition-fast)]',
  'focus:bg-[var(--color-surface-tertiary)]',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50'
)

const labelStyles = cn(
  'px-[var(--spacing-2)] py-[var(--spacing-1-5)]',
  'text-[var(--text-sm)] font-[var(--font-semibold)]'
)

const separatorStyles = cn(
  '-mx-[var(--spacing-1)] my-[var(--spacing-1)]',
  'h-px bg-[var(--color-border)]'
)

const shortcutStyles = cn(
  'ml-auto text-[var(--text-xs)]',
  'tracking-widest',
  'text-[var(--color-text-muted)]'
)

export function useDropdownMenu() {
  return {
    contentStyles,
    itemStyles,
    labelStyles,
    separatorStyles,
    shortcutStyles,
  }
}
