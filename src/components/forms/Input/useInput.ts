import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { InputSize } from './Input.types'

const sizeStyles: Record<InputSize, string> = {
  sm: 'h-8 text-[var(--text-sm)] px-[var(--spacing-2)]',
  md: 'h-10 text-[var(--text-base)] px-[var(--space-input-x)]',
  lg: 'h-12 text-[var(--text-lg)] px-[var(--spacing-4)]',
}

const baseStyles = cn(
  'w-full rounded-[var(--radius-input)]',
  'border border-[var(--color-border)]',
  'bg-[var(--color-surface)]',
  'text-[var(--color-text-primary)]',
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

interface UseInputOptions {
  size?: InputSize
  error?: boolean
  hasLeftElement?: boolean
  hasRightElement?: boolean
  className?: string
}

export function useInput({
  size = 'md',
  error = false,
  hasLeftElement = false,
  hasRightElement = false,
  className,
}: UseInputOptions) {
  const inputClasses = useMemo(() => {
    return cn(
      baseStyles,
      sizeStyles[size],
      error && errorStyles,
      hasLeftElement && 'pl-10',
      hasRightElement && 'pr-10',
      className
    )
  }, [size, error, hasLeftElement, hasRightElement, className])

  const wrapperClasses = useMemo(() => {
    return 'relative w-full'
  }, [])

  return { inputClasses, wrapperClasses }
}
