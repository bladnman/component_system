import { cn } from '@/utils/cn'

const rootStyles = cn(
  'relative h-2 w-full overflow-hidden rounded-[var(--radius-full)]',
  'bg-[var(--color-surface-tertiary)]'
)

const indicatorStyles = cn(
  'h-full bg-[var(--color-primary)] transition-all duration-[var(--transition-slow)]'
)

const indeterminateStyles = cn(
  'animate-[progress-indeterminate_1.5s_ease-in-out_infinite]'
)

export function useProgress(indeterminate: boolean = false) {
  return {
    rootStyles,
    indicatorStyles: cn(indicatorStyles, indeterminate && indeterminateStyles),
  }
}
