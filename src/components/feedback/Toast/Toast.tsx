import { forwardRef } from 'react'
import type { ToastProps } from './Toast.types'
import { useToast } from './useToast'

export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { variant = 'info', title, description, action, onClose, className, children, ...props },
  ref
) {
  const { toastClasses } = useToast({ variant, className })

  return (
    <div ref={ref} className={toastClasses} {...props}>
      <div className="flex-1">
        {title && (
          <div className="text-[var(--text-sm)] font-[var(--font-semibold)] text-[var(--color-text-primary)]">
            {title}
          </div>
        )}
        {description && (
          <div className="mt-[var(--spacing-1)] text-[var(--text-sm)] text-[var(--color-text-secondary)]">
            {description}
          </div>
        )}
        {children}
      </div>
      <div className="flex items-center gap-[var(--gap-sm)]">
        {action}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-[var(--radius-md)] p-[var(--spacing-1)] hover:bg-[var(--color-surface-tertiary)] transition-colors"
            aria-label="Close"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
})
