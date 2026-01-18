import { forwardRef } from 'react'
import type {
  PaginationProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationPreviousProps,
  PaginationNextProps,
  PaginationEllipsisProps,
} from './Pagination.types'
import { usePagination } from './usePagination'
import { cn } from '@/utils/cn'

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  function Pagination({ className, ...props }, ref) {
    return (
      <nav
        ref={ref}
        role="navigation"
        aria-label="pagination"
        className={cn('mx-auto flex w-full justify-center', className)}
        {...props}
      />
    )
  }
)

export const PaginationContent = forwardRef<HTMLUListElement, PaginationContentProps>(
  function PaginationContent({ className, ...props }, ref) {
    const { contentStyles } = usePagination()
    return <ul ref={ref} className={cn(contentStyles, className)} {...props} />
  }
)

export const PaginationItem = forwardRef<HTMLLIElement, PaginationItemProps>(
  function PaginationItem({ className, ...props }, ref) {
    const { itemStyles } = usePagination()
    return <li ref={ref} className={cn(itemStyles, className)} {...props} />
  }
)

export const PaginationLink = forwardRef<HTMLButtonElement, PaginationLinkProps>(
  function PaginationLink({ isActive, className, ...props }, ref) {
    const { linkStyles, linkActiveStyles } = usePagination()
    return (
      <button
        ref={ref}
        aria-current={isActive ? 'page' : undefined}
        className={cn(linkStyles, isActive && linkActiveStyles, className)}
        {...props}
      />
    )
  }
)

export const PaginationPrevious = forwardRef<HTMLButtonElement, PaginationPreviousProps>(
  function PaginationPrevious({ className, ...props }, ref) {
    const { linkStyles, navButtonStyles } = usePagination()
    return (
      <button
        ref={ref}
        aria-label="Go to previous page"
        className={cn(linkStyles, navButtonStyles, className)}
        {...props}
      >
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
          <path d="m15 18-6-6 6-6" />
        </svg>
        <span>Previous</span>
      </button>
    )
  }
)

export const PaginationNext = forwardRef<HTMLButtonElement, PaginationNextProps>(
  function PaginationNext({ className, ...props }, ref) {
    const { linkStyles, navButtonStyles } = usePagination()
    return (
      <button
        ref={ref}
        aria-label="Go to next page"
        className={cn(linkStyles, navButtonStyles, className)}
        {...props}
      >
        <span>Next</span>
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
      </button>
    )
  }
)

export const PaginationEllipsis = forwardRef<HTMLSpanElement, PaginationEllipsisProps>(
  function PaginationEllipsis({ className, ...props }, ref) {
    const { ellipsisStyles } = usePagination()
    return (
      <span ref={ref} aria-hidden className={cn(ellipsisStyles, className)} {...props}>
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
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </svg>
        <span className="sr-only">More pages</span>
      </span>
    )
  }
)
