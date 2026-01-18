import { cn } from '@/utils/cn'
import type { AvatarSize } from './Avatar.types'

const sizeStyles: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-[var(--text-xs)]',
  sm: 'h-8 w-8 text-[var(--text-sm)]',
  md: 'h-10 w-10 text-[var(--text-base)]',
  lg: 'h-12 w-12 text-[var(--text-lg)]',
  xl: 'h-16 w-16 text-[var(--text-xl)]',
}

const rootStyles = cn(
  'relative flex shrink-0 overflow-hidden rounded-[var(--radius-avatar)]'
)

const imageStyles = cn('aspect-square h-full w-full object-cover')

const fallbackStyles = cn(
  'flex h-full w-full items-center justify-center',
  'rounded-[var(--radius-avatar)]',
  'bg-[var(--color-surface-tertiary)]',
  'font-[var(--font-medium)]',
  'text-[var(--color-text-secondary)]'
)

export function useAvatar(size: AvatarSize = 'md') {
  return {
    rootStyles: cn(rootStyles, sizeStyles[size]),
    imageStyles,
    fallbackStyles,
  }
}
