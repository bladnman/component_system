import { cn } from '@/utils/cn'

const tableStyles = cn('w-full caption-bottom text-[var(--text-sm)]')

const headerStyles = cn('[&_tr]:border-b')

const bodyStyles = cn('[&_tr:last-child]:border-0')

const footerStyles = cn(
  'border-t border-[var(--color-border)]',
  'bg-[var(--color-surface-secondary)]',
  'font-[var(--font-medium)]'
)

const rowStyles = cn(
  'border-b border-[var(--color-border)]',
  'transition-colors duration-[var(--transition-fast)]'
)

const rowHoverableStyles = cn('hover:bg-[var(--color-surface-secondary)]')

const rowStripedStyles = cn('even:bg-[var(--color-surface-secondary)]')

const headStyles = cn(
  'h-12 px-[var(--spacing-4)]',
  'text-left align-middle font-[var(--font-medium)]',
  'text-[var(--color-text-secondary)]',
  '[&:has([role=checkbox])]:pr-0'
)

const cellStyles = cn(
  'p-[var(--spacing-4)] align-middle',
  '[&:has([role=checkbox])]:pr-0'
)

const captionStyles = cn(
  'mt-[var(--spacing-4)] text-[var(--text-sm)]',
  'text-[var(--color-text-secondary)]'
)

export function useTable(striped = false, hoverable = false) {
  return {
    tableStyles,
    headerStyles,
    bodyStyles,
    footerStyles,
    rowStyles: cn(rowStyles, hoverable && rowHoverableStyles, striped && rowStripedStyles),
    headStyles,
    cellStyles,
    captionStyles,
  }
}
