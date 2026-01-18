import { forwardRef } from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import type { RadioGroupProps, RadioProps } from './Radio.types'
import { useRadio } from './useRadio'
import { cn } from '@/utils/cn'

export const RadioGroup = forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(function RadioGroup({ className, ...props }, ref) {
  const { groupStyles } = useRadio()
  return (
    <RadioGroupPrimitive.Root ref={ref} className={cn(groupStyles, className)} {...props} />
  )
})

export const Radio = forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioProps
>(function Radio({ label, className, id, ...props }, ref) {
  const { itemStyles, indicatorStyles, dotStyles } = useRadio()
  const inputId = id ?? `radio-${Math.random().toString(36).slice(2, 9)}`

  return (
    <div className="flex items-center gap-[var(--gap-sm)]">
      <RadioGroupPrimitive.Item
        ref={ref}
        id={inputId}
        className={cn(itemStyles, className)}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className={indicatorStyles}>
          <div className={dotStyles} />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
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
