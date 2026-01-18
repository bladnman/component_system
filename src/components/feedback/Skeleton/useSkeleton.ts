import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { SkeletonVariant } from './Skeleton.types'

const variantStyles: Record<SkeletonVariant, string> = {
  text: 'h-4 rounded-[var(--radius-sm)]',
  circular: 'rounded-[var(--radius-full)]',
  rectangular: 'rounded-[var(--radius-md)]',
}

const animationStyles = {
  pulse: 'animate-pulse',
  wave: 'animate-[shimmer_2s_linear_infinite] bg-gradient-to-r from-[var(--color-surface-tertiary)] via-[var(--color-surface-secondary)] to-[var(--color-surface-tertiary)] bg-[length:200%_100%]',
  none: '',
}

const baseStyles = cn('bg-[var(--color-surface-tertiary)]')

interface UseSkeletonOptions {
  variant?: SkeletonVariant
  animation?: 'pulse' | 'wave' | 'none'
  className?: string
}

export function useSkeleton({
  variant = 'text',
  animation = 'pulse',
  className,
}: UseSkeletonOptions) {
  const skeletonClasses = useMemo(() => {
    return cn(baseStyles, variantStyles[variant], animationStyles[animation], className)
  }, [variant, animation, className])

  return { skeletonClasses }
}
