import { forwardRef } from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import type { ProgressProps } from './Progress.types'
import { useProgress } from './useProgress'
import { cn } from '@/utils/cn'

export const Progress = forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(function Progress({ value = 0, max = 100, indeterminate = false, className, ...props }, ref) {
  const { rootStyles, indicatorStyles } = useProgress(indeterminate)
  const percentage = indeterminate ? 50 : (value / max) * 100

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(rootStyles, className)}
      value={indeterminate ? null : value}
      max={max}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={indicatorStyles}
        style={{ width: `${percentage}%` }}
      />
    </ProgressPrimitive.Root>
  )
})
