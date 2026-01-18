import { forwardRef } from 'react'
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import type {
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuLabelProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
} from './DropdownMenu.types'
import { useDropdownMenu } from './useDropdownMenu'
import { cn } from '@/utils/cn'

export function DropdownMenu({ children, ...props }: DropdownMenuProps) {
  return <DropdownMenuPrimitive.Root {...props}>{children}</DropdownMenuPrimitive.Root>
}

export const DropdownMenuTrigger = forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Trigger>,
  DropdownMenuTriggerProps
>(function DropdownMenuTrigger({ className, ...props }, ref) {
  return <DropdownMenuPrimitive.Trigger ref={ref} className={className} {...props} />
})

export const DropdownMenuContent = forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(function DropdownMenuContent({ className, sideOffset = 4, ...props }, ref) {
  const { contentStyles } = useDropdownMenu()

  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(contentStyles, className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
})

export const DropdownMenuItem = forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(function DropdownMenuItem({ inset, icon, className, children, ...props }, ref) {
  const { itemStyles } = useDropdownMenu()

  return (
    <DropdownMenuPrimitive.Item
      ref={ref}
      className={cn(itemStyles, inset && 'pl-[var(--spacing-8)]', className)}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </DropdownMenuPrimitive.Item>
  )
})

export const DropdownMenuLabel = forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  DropdownMenuLabelProps
>(function DropdownMenuLabel({ inset, className, ...props }, ref) {
  const { labelStyles } = useDropdownMenu()

  return (
    <DropdownMenuPrimitive.Label
      ref={ref}
      className={cn(labelStyles, inset && 'pl-[var(--spacing-8)]', className)}
      {...props}
    />
  )
})

export const DropdownMenuSeparator = forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  DropdownMenuSeparatorProps
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  const { separatorStyles } = useDropdownMenu()

  return (
    <DropdownMenuPrimitive.Separator
      ref={ref}
      className={cn(separatorStyles, className)}
      {...props}
    />
  )
})

export function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  const { shortcutStyles } = useDropdownMenu()

  return <span className={cn(shortcutStyles, className)} {...props} />
}

export const DropdownMenuGroup = DropdownMenuPrimitive.Group
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal
export const DropdownMenuSub = DropdownMenuPrimitive.Sub
export const DropdownMenuSubContent = DropdownMenuPrimitive.SubContent
export const DropdownMenuSubTrigger = DropdownMenuPrimitive.SubTrigger
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup
