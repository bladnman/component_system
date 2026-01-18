import { forwardRef, createContext, useContext } from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps, TabsVariant } from './Tabs.types'
import { useTabs } from './useTabs'
import { cn } from '@/utils/cn'

const TabsVariantContext = createContext<TabsVariant>('default')

export function Tabs({ variant = 'default', children, ...props }: TabsProps) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.Root {...props}>{children}</TabsPrimitive.Root>
    </TabsVariantContext.Provider>
  )
}

export const TabsList = forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(function TabsList({ variant, className, ...props }, ref) {
  const contextVariant = useContext(TabsVariantContext)
  const { listStyles } = useTabs(variant ?? contextVariant)

  return (
    <TabsPrimitive.List ref={ref} className={cn(listStyles, className)} {...props} />
  )
})

export const TabsTrigger = forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(function TabsTrigger({ variant, className, ...props }, ref) {
  const contextVariant = useContext(TabsVariantContext)
  const { triggerStyles } = useTabs(variant ?? contextVariant)

  return (
    <TabsPrimitive.Trigger ref={ref} className={cn(triggerStyles, className)} {...props} />
  )
})

export const TabsContent = forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  TabsContentProps
>(function TabsContent({ className, ...props }, ref) {
  const { contentStyles } = useTabs()

  return (
    <TabsPrimitive.Content ref={ref} className={cn(contentStyles, className)} {...props} />
  )
})
