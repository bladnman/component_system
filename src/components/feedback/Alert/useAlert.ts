import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { AlertVariant } from './Alert.types'

const variantStyles: Record<AlertVariant, string> = {
  info: cn(
    'bg-[var(--color-info-light)]',
    'border-[var(--color-info-border)]',
    'text-[var(--color-info)]'
  ),
  success: cn(
    'bg-[var(--color-success-light)]',
    'border-[var(--color-success-border)]',
    'text-[var(--color-success)]'
  ),
  warning: cn(
    'bg-[var(--color-warning-light)]',
    'border-[var(--color-warning-border)]',
    'text-[var(--color-warning)]'
  ),
  error: cn(
    'bg-[var(--color-error-light)]',
    'border-[var(--color-error-border)]',
    'text-[var(--color-error)]'
  ),
}

const baseStyles = cn(
  'relative w-full rounded-[var(--radius-lg)]',
  'border p-[var(--spacing-4)]'
)

interface UseAlertOptions {
  variant?: AlertVariant
  className?: string
}

export function useAlert({ variant = 'info', className }: UseAlertOptions) {
  const alertClasses = useMemo(() => {
    return cn(baseStyles, variantStyles[variant], className)
  }, [variant, className])

  return { alertClasses }
}
