import { forwardRef } from 'react'
import type { BadgeProps } from './Badge.types'
import { useBadge } from './useBadge'

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'default', className, children, ...props },
  ref
) {
  const { badgeClasses } = useBadge({ variant, className })

  return (
    <span ref={ref} className={badgeClasses} {...props}>
      {children}
    </span>
  )
})
