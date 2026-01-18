import { cn } from '@/utils/cn'
import type { MenuOrientation } from './Menu.types'

const menuStyles: Record<MenuOrientation, string> = {
  vertical: 'flex flex-col gap-[var(--spacing-1)]',
  horizontal: 'flex flex-row items-center gap-[var(--spacing-1)]',
}

const itemStyles = cn(
  'flex items-center gap-[var(--gap-sm)] w-full',
  'px-[var(--spacing-3)] py-[var(--spacing-2)]',
  'rounded-[var(--radius-md)]',
  'text-[var(--text-sm)]',
  'text-left',
  'transition-colors duration-[var(--transition-normal)]',
  'hover:bg-[var(--color-surface-tertiary)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]',
  'disabled:opacity-50 disabled:pointer-events-none'
)

const itemActiveStyles = cn(
  'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
)

const dividerStyles = cn(
  'h-px bg-[var(--color-border)] my-[var(--spacing-1)]'
)

export function useMenu(orientation: MenuOrientation = 'vertical') {
  return {
    menuStyles: menuStyles[orientation],
    itemStyles,
    itemActiveStyles,
    dividerStyles,
  }
}
