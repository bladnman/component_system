import { forwardRef, useState } from 'react'
import type { AvatarProps, AvatarImageProps, AvatarFallbackProps } from './Avatar.types'
import { useAvatar } from './useAvatar'
import { cn } from '@/utils/cn'

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = 'md', className, children, ...props },
  ref
) {
  const { rootStyles } = useAvatar(size)

  return (
    <span ref={ref} className={cn(rootStyles, className)} {...props}>
      {children}
    </span>
  )
})

export const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage(
  { className, alt, onError, ...props },
  ref
) {
  const { imageStyles } = useAvatar()
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return null
  }

  return (
    <img
      ref={ref}
      alt={alt}
      className={cn(imageStyles, className)}
      onError={(e) => {
        setHasError(true)
        onError?.(e)
      }}
      {...props}
    />
  )
})

export const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ className, children, ...props }, ref) {
    const { fallbackStyles } = useAvatar()

    return (
      <span ref={ref} className={cn(fallbackStyles, className)} {...props}>
        {children}
      </span>
    )
  }
)
