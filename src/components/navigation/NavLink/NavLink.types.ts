import type { HTMLAttributes, ReactNode } from 'react'

export interface NavLinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href?: string
  isActive?: boolean
  icon?: ReactNode
}
