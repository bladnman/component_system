import { forwardRef } from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import type { CheckboxProps } from './Checkbox.types'
import { useCheckbox } from './useCheckbox'
import { cn } from '@/utils/cn'

export const Checkbox = forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(function Checkbox({ label, description, className, id, ...props }, ref) {
  const { rootStyles, indicatorStyles } = useCheckbox()
  const inputId = id ?? `checkbox-${Math.random().toString(36).slice(2, 9)}`

  return (
    <div className="flex items-start gap-[var(--gap-sm)]">
      <CheckboxPrimitive.Root
        ref={ref}
        id={inputId}
        className={cn(rootStyles, className)}
        {...props}
      >
        <CheckboxPrimitive.Indicator className={indicatorStyles}>
          {props.checked === 'indeterminate' ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6H9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6L5 8.5L9.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <label
              htmlFor={inputId}
              className="text-[var(--text-sm)] font-[var(--font-medium)] text-[var(--color-text-primary)] cursor-pointer"
            >
              {label}
            </label>
          )}
          {description && (
            <span className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  )
})
