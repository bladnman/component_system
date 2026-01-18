import { cn } from '@/utils/cn'

const groupStyles = cn('grid gap-[var(--gap-sm)]')

const itemStyles = cn(
  'aspect-square h-5 w-5 rounded-[var(--radius-full)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'transition-all duration-[var(--transition-normal)]',
  'hover:border-[var(--color-border-hover)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] focus-visible:ring-offset-2',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'data-[state=checked]:border-[var(--color-primary)]'
)

const indicatorStyles = cn(
  'flex items-center justify-center'
)

const dotStyles = cn(
  'h-2.5 w-2.5 rounded-[var(--radius-full)]',
  'bg-[var(--color-primary)]'
)

export function useRadio() {
  return {
    groupStyles,
    itemStyles,
    indicatorStyles,
    dotStyles,
  }
}
