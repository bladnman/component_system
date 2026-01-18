import { forwardRef } from 'react'
import type { TextareaProps } from './Textarea.types'
import { useTextarea } from './useTextarea'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ error = false, errorMessage, resize = 'vertical', className, ...props }, ref) {
    const { textareaClasses } = useTextarea({ error, resize, className })

    return (
      <div className="w-full">
        <textarea ref={ref} className={textareaClasses} {...props} />
        {error && errorMessage && (
          <p className="mt-[var(--spacing-1)] text-[var(--text-sm)] text-[var(--color-error)]">
            {errorMessage}
          </p>
        )}
      </div>
    )
  }
)
