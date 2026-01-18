import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Root> {
  children: ReactNode
}

export interface ModalContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  size?: ModalSize
  showClose?: boolean
}

export interface ModalHeaderProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode
}

export interface ModalFooterProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode
}

export interface ModalTitleProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Title> {}

export interface ModalDescriptionProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Description> {}
