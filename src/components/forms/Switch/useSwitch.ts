import { cn } from '@/utils/cn'

const rootStyles = cn(
  'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[var(--radius-full)]',
  'border-2 border-transparent',
  'bg-[var(--color-border)]',
  'transition-all duration-[var(--transition-normal)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] focus-visible:ring-offset-2',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'data-[state=checked]:bg-[var(--color-primary)]'
)

const thumbStyles = cn(
  'pointer-events-none block h-5 w-5 rounded-[var(--radius-full)]',
  'bg-[var(--color-surface)]',
  'shadow-[var(--shadow-sm)]',
  'transition-transform duration-[var(--transition-normal)]',
  'data-[state=checked]:translate-x-5',
  'data-[state=unchecked]:translate-x-0'
)

export function useSwitch() {
  return { rootStyles, thumbStyles }
}
