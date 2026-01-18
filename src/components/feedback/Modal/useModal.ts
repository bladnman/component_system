import { cn } from '@/utils/cn'
import type { ModalSize } from './Modal.types'

const sizeStyles: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-[calc(100vw-2rem)]',
}

const overlayStyles = cn(
  'fixed inset-0 z-50',
  'bg-[var(--color-surface-overlay)]',
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
)

const contentStyles = cn(
  'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2',
  'w-full',
  'bg-[var(--color-surface)]',
  'rounded-[var(--radius-modal)]',
  'shadow-[var(--shadow-modal)]',
  'p-[var(--space-modal-padding)]',
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
  'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
  'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
  'duration-[var(--transition-normal)]'
)

const closeButtonStyles = cn(
  'absolute right-4 top-4',
  'rounded-[var(--radius-sm)]',
  'opacity-70 hover:opacity-100',
  'transition-opacity',
  'focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]',
  'disabled:pointer-events-none'
)

export function useModal(size: ModalSize = 'md') {
  return {
    overlayStyles,
    contentStyles: cn(contentStyles, sizeStyles[size]),
    closeButtonStyles,
  }
}
