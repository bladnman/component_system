import { forwardRef } from 'react'
import type { MenuProps, MenuItemProps, MenuDividerProps } from './Menu.types'
import { useMenu } from './useMenu'
import { cn } from '@/utils/cn'

export const Menu = forwardRef<HTMLElement, MenuProps>(function Menu(
  { orientation = 'vertical', className, children, ...props },
  ref
) {
  const { menuStyles } = useMenu(orientation)

  return (
    <nav ref={ref} role="menu" className={cn(menuStyles, className)} {...props}>
      {children}
    </nav>
  )
})

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { icon, isActive = false, disabled = false, className, children, ...props },
  ref
) {
  const { itemStyles, itemActiveStyles } = useMenu()

  return (
    <button
      ref={ref}
      role="menuitem"
      disabled={disabled}
      className={cn(itemStyles, isActive && itemActiveStyles, className)}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  )
})

export const MenuDivider = forwardRef<HTMLDivElement, MenuDividerProps>(function MenuDivider(
  { className, ...props },
  ref
) {
  const { dividerStyles } = useMenu()

  return <div ref={ref} role="separator" className={cn(dividerStyles, className)} {...props} />
})
