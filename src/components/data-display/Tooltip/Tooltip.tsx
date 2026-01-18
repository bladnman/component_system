import { forwardRef } from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import type {
  TooltipProviderProps,
  TooltipProps,
  TooltipTriggerProps,
  TooltipContentProps,
} from './Tooltip.types'
import { useTooltip } from './useTooltip'
import { cn } from '@/utils/cn'

export function TooltipProvider({ children, ...props }: TooltipProviderProps) {
  return <TooltipPrimitive.Provider {...props}>{children}</TooltipPrimitive.Provider>
}

export function Tooltip({ children, ...props }: TooltipProps) {
  return <TooltipPrimitive.Root {...props}>{children}</TooltipPrimitive.Root>
}

export const TooltipTrigger = forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Trigger>,
  TooltipTriggerProps
>(function TooltipTrigger({ className, ...props }, ref) {
  return <TooltipPrimitive.Trigger ref={ref} className={className} {...props} />
})

export const TooltipContent = forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(function TooltipContent({ className, sideOffset = 4, ...props }, ref) {
  const { contentStyles } = useTooltip()

  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(contentStyles, className)}
        {...props}
      />
    </TooltipPrimitive.Portal>
  )
})
