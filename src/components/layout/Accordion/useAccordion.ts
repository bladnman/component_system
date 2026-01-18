import { cn } from '@/utils/cn'

const itemStyles = cn('border-b border-[var(--color-border)]')

const triggerStyles = cn(
  'flex flex-1 items-center justify-between',
  'py-[var(--spacing-4)] font-[var(--font-medium)]',
  'transition-all duration-[var(--transition-normal)]',
  'hover:underline',
  '[&[data-state=open]>svg]:rotate-180'
)

const contentStyles = cn(
  'overflow-hidden text-[var(--text-sm)]',
  'data-[state=closed]:animate-accordion-up',
  'data-[state=open]:animate-accordion-down'
)

const contentInnerStyles = cn('pb-[var(--spacing-4)] pt-0')

export function useAccordion() {
  return {
    itemStyles,
    triggerStyles,
    contentStyles,
    contentInnerStyles,
  }
}
