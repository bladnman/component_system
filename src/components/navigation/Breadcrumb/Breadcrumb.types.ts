import type { HTMLAttributes, ReactNode } from 'react'

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {}

export interface BreadcrumbListProps extends HTMLAttributes<HTMLOListElement> {}

export interface BreadcrumbItemProps extends HTMLAttributes<HTMLLIElement> {}

export interface BreadcrumbLinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href?: string
  asChild?: boolean
}

export interface BreadcrumbSeparatorProps extends HTMLAttributes<HTMLLIElement> {
  children?: ReactNode
}

export interface BreadcrumbPageProps extends HTMLAttributes<HTMLSpanElement> {}
