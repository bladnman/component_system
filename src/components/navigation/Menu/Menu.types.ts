import type { HTMLAttributes, ReactNode } from 'react'

export type MenuOrientation = 'vertical' | 'horizontal'

export interface MenuProps extends HTMLAttributes<HTMLElement> {
  orientation?: MenuOrientation
}

export interface MenuItemProps extends HTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
  isActive?: boolean
  disabled?: boolean
}

export interface MenuDividerProps extends HTMLAttributes<HTMLDivElement> {}
