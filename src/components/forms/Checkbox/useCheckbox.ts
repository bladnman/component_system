import { cn } from '@/utils/cn'

const rootStyles = cn(
  'h-5 w-5 shrink-0 rounded-[var(--radius-sm)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'transition-all duration-[var(--transition-normal)]',
  'hover:border-[var(--color-border-hover)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] focus-visible:ring-offset-2',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  'data-[state=checked]:bg-[var(--color-primary)] data-[state=checked]:border-[var(--color-primary)]',
  'data-[state=indeterminate]:bg-[var(--color-primary)] data-[state=indeterminate]:border-[var(--color-primary)]'
)

const indicatorStyles = cn(
  'flex items-center justify-center text-[var(--color-text-inverse)]'
)

export function useCheckbox() {
  return { rootStyles, indicatorStyles }
}
