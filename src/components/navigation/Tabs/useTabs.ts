import { cn } from '@/utils/cn'
import type { TabsVariant } from './Tabs.types'

const listVariantStyles: Record<TabsVariant, string> = {
  default: cn(
    'inline-flex h-10 items-center justify-center rounded-[var(--radius-lg)]',
    'bg-[var(--color-surface-secondary)] p-[var(--spacing-1)]'
  ),
  pills: cn('inline-flex items-center gap-[var(--gap-sm)]'),
  underline: cn(
    'inline-flex items-center gap-[var(--gap-md)]',
    'border-b border-[var(--color-border)]'
  ),
}

const triggerVariantStyles: Record<TabsVariant, string> = {
  default: cn(
    'inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius-md)]',
    'px-[var(--spacing-3)] py-[var(--spacing-1-5)]',
    'text-[var(--text-sm)] font-[var(--font-medium)]',
    'transition-all duration-[var(--transition-normal)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-[state=active]:bg-[var(--color-surface)] data-[state=active]:shadow-[var(--shadow-sm)]'
  ),
  pills: cn(
    'inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius-full)]',
    'px-[var(--spacing-4)] py-[var(--spacing-2)]',
    'text-[var(--text-sm)] font-[var(--font-medium)]',
    'transition-all duration-[var(--transition-normal)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-50',
    'hover:bg-[var(--color-surface-tertiary)]',
    'data-[state=active]:bg-[var(--color-primary)] data-[state=active]:text-[var(--color-text-inverse)]'
  ),
  underline: cn(
    'inline-flex items-center justify-center whitespace-nowrap',
    'px-[var(--spacing-1)] pb-[var(--spacing-3)]',
    'text-[var(--text-sm)] font-[var(--font-medium)]',
    'border-b-2 border-transparent -mb-px',
    'transition-all duration-[var(--transition-normal)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-50',
    'hover:text-[var(--color-text-primary)]',
    'data-[state=active]:border-[var(--color-primary)] data-[state=active]:text-[var(--color-primary)]'
  ),
}

const contentStyles = cn(
  'mt-[var(--spacing-4)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]'
)

export function useTabs(variant: TabsVariant = 'default') {
  return {
    listStyles: listVariantStyles[variant],
    triggerStyles: triggerVariantStyles[variant],
    contentStyles,
  }
}
