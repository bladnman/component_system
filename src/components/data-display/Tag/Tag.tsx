import { forwardRef } from 'react'
import type { TagProps } from './Tag.types'
import { useTag } from './useTag'

export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { variant = 'default', removable = false, onRemove, className, children, ...props },
  ref
) {
  const { tagClasses } = useTag({ variant, className })

  return (
    <span ref={ref} className={tagClasses} {...props}>
      {children}
      {removable && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-[var(--spacing-0-5)] rounded-[var(--radius-sm)] hover:bg-[var(--color-surface-overlay)] transition-colors p-[var(--spacing-0-5)]"
          aria-label="Remove"
        >
          <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
          </svg>
        </button>
      )}
    </span>
  )
})
