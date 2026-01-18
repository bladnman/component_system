import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { SpinnerSize } from './Spinner.types'

const sizeStyles: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
}

const baseStyles = cn(
  'animate-spin text-[var(--color-primary)]'
)

interface UseSpinnerOptions {
  size?: SpinnerSize
  className?: string
}

export function useSpinner({ size = 'md', className }: UseSpinnerOptions) {
  const spinnerClasses = useMemo(() => {
    return cn(baseStyles, sizeStyles[size], className)
  }, [size, className])

  return { spinnerClasses }
}
