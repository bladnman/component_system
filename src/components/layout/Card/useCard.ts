import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { CardVariant } from './Card.types'

const variantStyles: Record<CardVariant, string> = {
  default: cn(
    'bg-[var(--color-surface)]',
    'border border-[var(--color-border)]',
    'shadow-[var(--shadow-card)]'
  ),
  elevated: cn(
    'bg-[var(--color-surface-elevated)]',
    'shadow-[var(--shadow-card-elevated)]'
  ),
  outlined: cn(
    'bg-[var(--color-surface)]',
    'border border-[var(--color-border)]'
  ),
}

const paddingStyles = {
  none: '',
  sm: 'p-[var(--spacing-3)]',
  md: 'p-[var(--space-card-padding)]',
  lg: 'p-[var(--spacing-8)]',
}

const baseStyles = cn('rounded-[var(--radius-card)]', 'overflow-hidden')

const interactiveStyles = cn(
  'cursor-pointer',
  'transition-all duration-[var(--transition-normal)]',
  'hover:shadow-[var(--shadow-card-hover)]',
  'hover:border-[var(--color-border-hover)]'
)

interface UseCardOptions {
  variant?: CardVariant
  interactive?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  className?: string
}

export function useCard({
  variant = 'default',
  interactive = false,
  padding = 'md',
  className,
}: UseCardOptions) {
  const cardClasses = useMemo(() => {
    return cn(
      baseStyles,
      variantStyles[variant],
      paddingStyles[padding],
      interactive && interactiveStyles,
      className
    )
  }, [variant, interactive, padding, className])

  return { cardClasses }
}
