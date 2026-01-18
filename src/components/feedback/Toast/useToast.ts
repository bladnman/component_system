import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ToastVariant } from './Toast.types'

const variantStyles: Record<ToastVariant, string> = {
  info: 'border-l-[var(--color-info)]',
  success: 'border-l-[var(--color-success)]',
  warning: 'border-l-[var(--color-warning)]',
  error: 'border-l-[var(--color-error)]',
}

const baseStyles = cn(
  'pointer-events-auto relative flex w-full items-center justify-between gap-[var(--gap-md)]',
  'overflow-hidden rounded-[var(--radius-lg)]',
  'border border-[var(--color-border)] border-l-4',
  'bg-[var(--color-surface)]',
  'p-[var(--spacing-4)]',
  'shadow-[var(--shadow-lg)]'
)

interface UseToastOptions {
  variant?: ToastVariant
  className?: string
}

export function useToast({ variant = 'info', className }: UseToastOptions) {
  const toastClasses = useMemo(() => {
    return cn(baseStyles, variantStyles[variant], className)
  }, [variant, className])

  return { toastClasses }
}
