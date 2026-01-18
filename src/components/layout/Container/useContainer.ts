import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ContainerSize } from './Container.types'

const sizeStyles: Record<ContainerSize, string> = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  full: 'max-w-full',
}

interface UseContainerOptions {
  size?: ContainerSize
  centered?: boolean
  className?: string
}

export function useContainer({
  size = 'lg',
  centered = true,
  className,
}: UseContainerOptions) {
  const containerClasses = useMemo(() => {
    return cn(
      'w-full',
      'px-[var(--spacing-4)] md:px-[var(--spacing-6)] lg:px-[var(--spacing-8)]',
      sizeStyles[size],
      centered && 'mx-auto',
      className
    )
  }, [size, centered, className])

  return { containerClasses }
}
