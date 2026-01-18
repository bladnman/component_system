import { cn } from '@/utils/cn'

const contentStyles = cn(
  'z-50 overflow-hidden',
  'rounded-[var(--radius-tooltip)]',
  'bg-[var(--color-gray-900)]',
  'px-[var(--spacing-3)] py-[var(--spacing-1-5)]',
  'text-[var(--text-sm)] text-[var(--color-white)]',
  'shadow-[var(--shadow-tooltip)]',
  'animate-in fade-in-0 zoom-in-95',
  'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
  'data-[side=bottom]:slide-in-from-top-2',
  'data-[side=left]:slide-in-from-right-2',
  'data-[side=right]:slide-in-from-left-2',
  'data-[side=top]:slide-in-from-bottom-2'
)

export function useTooltip() {
  return { contentStyles }
}
