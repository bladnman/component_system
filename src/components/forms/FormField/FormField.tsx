import { forwardRef } from 'react'
import type { FormFieldProps } from './FormField.types'
import { cn } from '@/utils/cn'

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  function FormField(
    { label, htmlFor, error, description, required = false, children, className, ...props },
    ref
  ) {
    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        {label && (
          <label
            htmlFor={htmlFor}
            className="block text-[var(--text-sm)] font-[var(--font-medium)] text-[var(--color-text-primary)] mb-[var(--spacing-1-5)]"
          >
            {label}
            {required && (
              <span className="text-[var(--color-error)] ml-[var(--spacing-0-5)]">*</span>
            )}
          </label>
        )}
        {children}
        {description && !error && (
          <p className="mt-[var(--spacing-1-5)] text-[var(--text-sm)] text-[var(--color-text-secondary)]">
            {description}
          </p>
        )}
        {error && (
          <p className="mt-[var(--spacing-1-5)] text-[var(--text-sm)] text-[var(--color-error)]">
            {error}
          </p>
        )}
      </div>
    )
  }
)
