import { forwardRef } from 'react'
import type { InputProps } from './Input.types'
import { useInput } from './useInput'

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    size = 'md',
    error = false,
    errorMessage,
    leftElement,
    rightElement,
    className,
    ...props
  },
  ref
) {
  const { inputClasses, wrapperClasses } = useInput({
    size,
    error,
    hasLeftElement: !!leftElement,
    hasRightElement: !!rightElement,
    className,
  })

  return (
    <div className="w-full">
      <div className={wrapperClasses}>
        {leftElement && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]">
            {leftElement}
          </div>
        )}
        <input ref={ref} className={inputClasses} {...props} />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]">
            {rightElement}
          </div>
        )}
      </div>
      {error && errorMessage && (
        <p className="mt-[var(--spacing-1)] text-[var(--text-sm)] text-[var(--color-error)]">
          {errorMessage}
        </p>
      )}
    </div>
  )
})
