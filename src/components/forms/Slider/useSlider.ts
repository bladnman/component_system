import { cn } from '@/utils/cn'

const rootStyles = cn(
  'relative flex w-full touch-none select-none items-center'
)

const trackStyles = cn(
  'relative h-2 w-full grow overflow-hidden rounded-[var(--radius-full)]',
  'bg-[var(--color-surface-tertiary)]'
)

const rangeStyles = cn(
  'absolute h-full bg-[var(--color-primary)]'
)

const thumbStyles = cn(
  'block h-5 w-5 rounded-[var(--radius-full)]',
  'border-2 border-[var(--color-primary)]',
  'bg-[var(--color-surface)]',
  'shadow-[var(--shadow-sm)]',
  'transition-colors duration-[var(--transition-normal)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] focus-visible:ring-offset-2',
  'disabled:pointer-events-none disabled:opacity-50'
)

export function useSlider() {
  return {
    rootStyles,
    trackStyles,
    rangeStyles,
    thumbStyles,
  }
}
