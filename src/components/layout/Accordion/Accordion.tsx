import { forwardRef } from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from './Accordion.types'
import { useAccordion } from './useAccordion'
import { cn } from '@/utils/cn'

export function Accordion({ className, children, ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root className={className} {...props}>
      {children}
    </AccordionPrimitive.Root>
  )
}

export const AccordionItem = forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(function AccordionItem({ className, ...props }, ref) {
  const { itemStyles } = useAccordion()
  return <AccordionPrimitive.Item ref={ref} className={cn(itemStyles, className)} {...props} />
})

export const AccordionTrigger = forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(function AccordionTrigger({ className, children, ...props }, ref) {
  const { triggerStyles } = useAccordion()

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger ref={ref} className={cn(triggerStyles, className)} {...props}>
        {children}
        <svg
          className="h-4 w-4 shrink-0 transition-transform duration-[var(--transition-normal)]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
})

export const AccordionContent = forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  AccordionContentProps
>(function AccordionContent({ className, children, ...props }, ref) {
  const { contentStyles, contentInnerStyles } = useAccordion()

  return (
    <AccordionPrimitive.Content ref={ref} className={cn(contentStyles, className)} {...props}>
      <div className={contentInnerStyles}>{children}</div>
    </AccordionPrimitive.Content>
  )
})
