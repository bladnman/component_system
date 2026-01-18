import { useMemo } from 'react'
import { cn } from '@/utils/cn'

const resizeStyles = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
}

const baseStyles = cn(
  'w-full min-h-[80px] rounded-[var(--radius-input)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'text-[var(--color-text-primary)]',
  'text-[var(--text-base)]',
  'px-[var(--space-input-x)] py-[var(--space-input-y)]',
  'placeholder:text-[var(--color-text-muted)]',
  'transition-all duration-[var(--transition-normal)]',
  'hover:border-[var(--color-border-hover)]',
  'focus:outline-none focus:border-[var(--color-border-focus)] focus:shadow-[var(--shadow-input-focus)]',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[var(--color-surface-secondary)]'
)

const errorStyles = cn(
  'border-[var(--color-error)]',
  'focus:border-[var(--color-error)] focus:shadow-[var(--shadow-input-error)]'
)

interface UseTextareaOptions {
  error?: boolean
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
  className?: string
}

export function useTextarea({
  error = false,
  resize = 'vertical',
  className,
}: UseTextareaOptions) {
  const textareaClasses = useMemo(() => {
    return cn(baseStyles, resizeStyles[resize], error && errorStyles, className)
  }, [error, resize, className])

  return { textareaClasses }
}
