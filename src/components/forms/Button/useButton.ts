import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ButtonVariant, ButtonSize } from './Button.types'

const variantStyles: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-[var(--color-primary)] text-[var(--color-text-inverse)]',
    'hover:bg-[var(--color-primary-hover)]',
    'active:bg-[var(--color-primary-active)]',
    'shadow-[var(--shadow-button)] hover:shadow-[var(--shadow-button-hover)]'
  ),
  secondary: cn(
    'bg-[var(--color-secondary)] text-[var(--color-text-inverse)]',
    'hover:bg-[var(--color-secondary-hover)]',
    'active:bg-[var(--color-secondary-active)]'
  ),
  outline: cn(
    'bg-transparent text-[var(--color-primary)]',
    'border border-[var(--color-primary)]',
    'hover:bg-[var(--color-primary-light)]',
    'active:bg-[var(--color-primary-light)]'
  ),
  ghost: cn(
    'bg-transparent text-[var(--color-text-primary)]',
    'hover:bg-[var(--color-surface-tertiary)]',
    'active:bg-[var(--color-surface-tertiary)]'
  ),
  destructive: cn(
    'bg-[var(--color-error)] text-[var(--color-text-inverse)]',
    'hover:bg-[var(--color-error-hover)]',
    'active:bg-[var(--color-error-hover)]'
  ),
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-[var(--space-button-x-sm)] py-[var(--space-button-y-sm)] text-[var(--text-sm)] rounded-[var(--radius-button-sm)]',
  md: 'px-[var(--space-button-x-md)] py-[var(--space-button-y-md)] text-[var(--text-sm)] rounded-[var(--radius-button)]',
  lg: 'px-[var(--space-button-x-lg)] py-[var(--space-button-y-lg)] text-[var(--text-base)] rounded-[var(--radius-button)]',
}

const baseStyles = cn(
  'inline-flex items-center justify-center gap-[var(--gap-sm)]',
  'font-[var(--font-medium)]',
  'transition-all duration-[var(--transition-normal)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] focus-visible:ring-offset-2',
  'disabled:opacity-50 disabled:pointer-events-none'
)

interface UseButtonOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  isLoading?: boolean
  className?: string
}

export function useButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  className,
}: UseButtonOptions) {
  const buttonClasses = useMemo(() => {
    return cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && 'w-full',
      isLoading && 'cursor-wait',
      className
    )
  }, [variant, size, fullWidth, isLoading, className])

  return { buttonClasses, isLoading }
}
