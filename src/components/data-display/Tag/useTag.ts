import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { TagVariant } from './Tag.types'

const variantStyles: Record<TagVariant, string> = {
  default: cn(
    'bg-[var(--color-surface-tertiary)]',
    'text-[var(--color-text-primary)]'
  ),
  primary: cn(
    'bg-[var(--color-primary-light)]',
    'text-[var(--color-primary)]'
  ),
  success: cn(
    'bg-[var(--color-success-light)]',
    'text-[var(--color-success)]'
  ),
  warning: cn(
    'bg-[var(--color-warning-light)]',
    'text-[var(--color-warning)]'
  ),
  error: cn(
    'bg-[var(--color-error-light)]',
    'text-[var(--color-error)]'
  ),
}

const baseStyles = cn(
  'inline-flex items-center gap-[var(--spacing-1)]',
  'rounded-[var(--radius-tag)]',
  'px-[var(--spacing-2)] py-[var(--spacing-0-5)]',
  'text-[var(--text-sm)]'
)

interface UseTagOptions {
  variant?: TagVariant
  className?: string
}

export function useTag({ variant = 'default', className }: UseTagOptions) {
  const tagClasses = useMemo(() => {
    return cn(baseStyles, variantStyles[variant], className)
  }, [variant, className])

  return { tagClasses }
}
