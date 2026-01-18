import { forwardRef } from 'react'
import type {
  BreadcrumbProps,
  BreadcrumbListProps,
  BreadcrumbItemProps,
  BreadcrumbLinkProps,
  BreadcrumbSeparatorProps,
  BreadcrumbPageProps,
} from './Breadcrumb.types'
import { useBreadcrumb } from './useBreadcrumb'
import { cn } from '@/utils/cn'

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  function Breadcrumb({ className, ...props }, ref) {
    return <nav ref={ref} aria-label="breadcrumb" className={className} {...props} />
  }
)

export const BreadcrumbList = forwardRef<HTMLOListElement, BreadcrumbListProps>(
  function BreadcrumbList({ className, ...props }, ref) {
    const { listStyles } = useBreadcrumb()
    return <ol ref={ref} className={cn(listStyles, className)} {...props} />
  }
)

export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ className, ...props }, ref) {
    const { itemStyles } = useBreadcrumb()
    return <li ref={ref} className={cn(itemStyles, className)} {...props} />
  }
)

export const BreadcrumbLink = forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink({ href, className, ...props }, ref) {
    const { linkStyles } = useBreadcrumb()
    return <a ref={ref} href={href} className={cn(linkStyles, className)} {...props} />
  }
)

export const BreadcrumbSeparator = forwardRef<HTMLLIElement, BreadcrumbSeparatorProps>(
  function BreadcrumbSeparator({ children, className, ...props }, ref) {
    const { separatorStyles } = useBreadcrumb()
    return (
      <li ref={ref} role="presentation" aria-hidden="true" className={cn(separatorStyles, className)} {...props}>
        {children ?? (
          <svg
            className="h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        )}
      </li>
    )
  }
)

export const BreadcrumbPage = forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  function BreadcrumbPage({ className, ...props }, ref) {
    const { pageStyles } = useBreadcrumb()
    return (
      <span
        ref={ref}
        role="link"
        aria-disabled="true"
        aria-current="page"
        className={cn(pageStyles, className)}
        {...props}
      />
    )
  }
)
