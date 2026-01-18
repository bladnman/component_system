import { forwardRef } from 'react'
import type { CardProps, CardHeaderProps, CardContentProps, CardFooterProps } from './Card.types'
import { useCard } from './useCard'
import { cn } from '@/utils/cn'

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = 'default', interactive = false, padding = 'md', className, children, ...props },
  ref
) {
  const { cardClasses } = useCard({ variant, interactive, padding, className })

  return (
    <div ref={ref} className={cardClasses} {...props}>
      {children}
    </div>
  )
})

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { className, children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('flex flex-col gap-[var(--spacing-1-5)]', className)}
      {...props}
    >
      {children}
    </div>
  )
})

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { className, children, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn('pt-[var(--spacing-4)]', className)} {...props}>
      {children}
    </div>
  )
})

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('flex items-center pt-[var(--spacing-4)]', className)}
      {...props}
    >
      {children}
    </div>
  )
})
