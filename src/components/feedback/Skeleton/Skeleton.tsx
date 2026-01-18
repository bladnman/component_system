import { forwardRef } from 'react'
import type { SkeletonProps } from './Skeleton.types'
import { useSkeleton } from './useSkeleton'

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { variant = 'text', width, height, animation = 'pulse', className, style, ...props },
  ref
) {
  const { skeletonClasses } = useSkeleton({ variant, animation, className })

  return (
    <div
      ref={ref}
      className={skeletonClasses}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      }}
      {...props}
    />
  )
})
