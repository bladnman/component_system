import { forwardRef } from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import type { SwitchProps } from './Switch.types'
import { useSwitch } from './useSwitch'
import { cn } from '@/utils/cn'

export const Switch = forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(function Switch({ label, className, id, ...props }, ref) {
  const { rootStyles, thumbStyles } = useSwitch()
  const inputId = id ?? `switch-${Math.random().toString(36).slice(2, 9)}`

  return (
    <div className="flex items-center gap-[var(--gap-sm)]">
      <SwitchPrimitive.Root
        ref={ref}
        id={inputId}
        className={cn(rootStyles, className)}
        {...props}
      >
        <SwitchPrimitive.Thumb className={thumbStyles} />
      </SwitchPrimitive.Root>
      {label && (
        <label
          htmlFor={inputId}
          className="text-[var(--text-sm)] font-[var(--font-medium)] text-[var(--color-text-primary)] cursor-pointer"
        >
          {label}
        </label>
      )}
    </div>
  )
})
