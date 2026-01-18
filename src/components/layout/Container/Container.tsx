import { forwardRef } from 'react'
import type { ContainerProps } from './Container.types'
import { useContainer } from './useContainer'

export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { size = 'lg', centered = true, className, children, ...props },
  ref
) {
  const { containerClasses } = useContainer({ size, centered, className })

  return (
    <div ref={ref} className={containerClasses} {...props}>
      {children}
    </div>
  )
})
