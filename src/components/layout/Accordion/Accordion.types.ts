import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'

export type AccordionProps = (
  | (AccordionPrimitive.AccordionSingleProps & { type: 'single' })
  | (AccordionPrimitive.AccordionMultipleProps & { type: 'multiple' })
) & {
  className?: string
  children?: ReactNode
}

export interface AccordionItemProps extends ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {}

export interface AccordionTriggerProps extends ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {}

export interface AccordionContentProps extends ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> {}
