import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { BadgeVariant } from './Badge.types'

const variantStyles: Record<BadgeVariant, string> = {
  default: cn(
    'bg-[var(--color-primary)]',
    'text-[var(--color-text-inverse)]'
  ),
  secondary: cn(
    'bg-[var(--color-secondary)]',
    'text-[var(--color-text-inverse)]'
  ),
  success: cn(
    'bg-[var(--color-success-light)]',
    'text-[var(--color-success)]',
    'border border-[var(--color-success-border)]'
  ),
  warning: cn(
    'bg-[var(--color-warning-light)]',
    'text-[var(--color-warning)]',
    'border border-[var(--color-warning-border)]'
  ),
  error: cn(
    'bg-[var(--color-error-light)]',
    'text-[var(--color-error)]',
    'border border-[var(--color-error-border)]'
  ),
  outline: cn(
    'bg-transparent',
    'text-[var(--color-text-primary)]',
    'border border-[var(--color-border)]'
  ),
}

const baseStyles = cn(
  'inline-flex items-center',
  'rounded-[var(--radius-badge)]',
  'px-[var(--spacing-2-5)] py-[var(--spacing-0-5)]',
  'text-[var(--text-xs)] font-[var(--font-semibold)]'
)

interface UseBadgeOptions {
  variant?: BadgeVariant
  className?: string
}

export function useBadge({ variant = 'default', className }: UseBadgeOptions) {
  const badgeClasses = useMemo(() => {
    return cn(baseStyles, variantStyles[variant], className)
  }, [variant, className])

  return { badgeClasses }
}
