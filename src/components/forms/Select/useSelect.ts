import { cn } from '@/utils/cn'

const triggerStyles = cn(
  'flex h-10 w-full items-center justify-between',
  'rounded-[var(--radius-input)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'px-[var(--space-input-x)] py-[var(--space-input-y)]',
  'text-[var(--text-base)]',
  'transition-all duration-[var(--transition-normal)]',
  'hover:border-[var(--color-border-hover)]',
  'focus:outline-none focus:border-[var(--color-border-focus)] focus:shadow-[var(--shadow-input-focus)]',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'placeholder:text-[var(--color-text-muted)]'
)

const triggerErrorStyles = cn(
  'border-[var(--color-error)]',
  'focus:border-[var(--color-error)] focus:shadow-[var(--shadow-input-error)]'
)

const contentStyles = cn(
  'relative z-50 max-h-96 min-w-[8rem] overflow-hidden',
  'rounded-[var(--radius-lg)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'shadow-[var(--shadow-dropdown)]',
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
  'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
  'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2'
)

const viewportStyles = cn('p-[var(--spacing-1)]')

const itemStyles = cn(
  'relative flex w-full cursor-pointer select-none items-center',
  'rounded-[var(--radius-sm)]',
  'py-[var(--spacing-1-5)] pl-[var(--spacing-8)] pr-[var(--spacing-2)]',
  'text-[var(--text-sm)]',
  'outline-none',
  'focus:bg-[var(--color-surface-tertiary)]',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50'
)

const labelStyles = cn(
  'py-[var(--spacing-1-5)] pl-[var(--spacing-8)] pr-[var(--spacing-2)]',
  'text-[var(--text-sm)] font-[var(--font-semibold)]',
  'text-[var(--color-text-secondary)]'
)

const separatorStyles = cn(
  '-mx-[var(--spacing-1)] my-[var(--spacing-1)]',
  'h-px bg-[var(--color-border)]'
)

export function useSelect(error: boolean = false) {
  return {
    triggerStyles: cn(triggerStyles, error && triggerErrorStyles),
    contentStyles,
    viewportStyles,
    itemStyles,
    labelStyles,
    separatorStyles,
  }
}
