import { forwardRef } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import type {
  ModalProps,
  ModalContentProps,
  ModalHeaderProps,
  ModalFooterProps,
  ModalTitleProps,
  ModalDescriptionProps,
} from './Modal.types'
import { useModal } from './useModal'
import { cn } from '@/utils/cn'

export function Modal({ children, ...props }: ModalProps) {
  return <DialogPrimitive.Root {...props}>{children}</DialogPrimitive.Root>
}

export const ModalTrigger = DialogPrimitive.Trigger

export const ModalPortal = DialogPrimitive.Portal

export const ModalClose = DialogPrimitive.Close

export const ModalOverlay = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(function ModalOverlay({ className, ...props }, ref) {
  const { overlayStyles } = useModal()
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(overlayStyles, className)}
      {...props}
    />
  )
})

export const ModalContent = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(function ModalContent({ size = 'md', showClose = true, className, children, ...props }, ref) {
  const { contentStyles, closeButtonStyles } = useModal(size)

  return (
    <ModalPortal>
      <ModalOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(contentStyles, className)}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close className={closeButtonStyles}>
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </ModalPortal>
  )
})

export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  function ModalHeader({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn('flex flex-col gap-[var(--spacing-1-5)] text-center sm:text-left', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

export const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
  function ModalFooter({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col-reverse sm:flex-row sm:justify-end gap-[var(--gap-sm)] mt-[var(--spacing-6)]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

export const ModalTitle = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  ModalTitleProps
>(function ModalTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn(
        'text-[var(--text-lg)] font-[var(--font-semibold)] text-[var(--color-text-primary)]',
        className
      )}
      {...props}
    />
  )
})

export const ModalDescription = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  ModalDescriptionProps
>(function ModalDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn('text-[var(--text-sm)] text-[var(--color-text-secondary)]', className)}
      {...props}
    />
  )
})
