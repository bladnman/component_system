import { forwardRef } from 'react'
import type { StackProps } from './Stack.types'
import { useStack } from './useStack'

export const Stack = forwardRef<HTMLDivElement, StackProps>(function Stack(
  {
    direction = 'vertical',
    spacing = 'md',
    align = 'stretch',
    justify = 'start',
    wrap = false,
    className,
    children,
    ...props
  },
  ref
) {
  const { stackClasses } = useStack({ direction, spacing, align, justify, wrap, className })

  return (
    <div ref={ref} className={stackClasses} {...props}>
      {children}
    </div>
  )
})

export const HStack = forwardRef<HTMLDivElement, Omit<StackProps, 'direction'>>(
  function HStack(props, ref) {
    return <Stack ref={ref} direction="horizontal" {...props} />
  }
)

export const VStack = forwardRef<HTMLDivElement, Omit<StackProps, 'direction'>>(
  function VStack(props, ref) {
    return <Stack ref={ref} direction="vertical" {...props} />
  }
)
