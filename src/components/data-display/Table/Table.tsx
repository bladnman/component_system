import { forwardRef, createContext, useContext } from 'react'
import type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableCaptionProps,
} from './Table.types'
import { useTable } from './useTable'
import { cn } from '@/utils/cn'

const TableContext = createContext<{ striped: boolean; hoverable: boolean }>({
  striped: false,
  hoverable: false,
})

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { striped = false, hoverable = false, className, children, ...props },
  ref
) {
  const { tableStyles } = useTable()

  return (
    <TableContext.Provider value={{ striped, hoverable }}>
      <div className="relative w-full overflow-auto">
        <table ref={ref} className={cn(tableStyles, className)} {...props}>
          {children}
        </table>
      </div>
    </TableContext.Provider>
  )
})

export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  function TableHeader({ className, ...props }, ref) {
    const { headerStyles } = useTable()
    return <thead ref={ref} className={cn(headerStyles, className)} {...props} />
  }
)

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  function TableBody({ className, ...props }, ref) {
    const { bodyStyles } = useTable()
    return <tbody ref={ref} className={cn(bodyStyles, className)} {...props} />
  }
)

export const TableFooter = forwardRef<HTMLTableSectionElement, TableFooterProps>(
  function TableFooter({ className, ...props }, ref) {
    const { footerStyles } = useTable()
    return <tfoot ref={ref} className={cn(footerStyles, className)} {...props} />
  }
)

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  function TableRow({ className, ...props }, ref) {
    const { striped, hoverable } = useContext(TableContext)
    const { rowStyles } = useTable(striped, hoverable)
    return <tr ref={ref} className={cn(rowStyles, className)} {...props} />
  }
)

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
  function TableHead({ sortable, sortDirection, className, children, ...props }, ref) {
    const { headStyles } = useTable()

    return (
      <th ref={ref} className={cn(headStyles, sortable && 'cursor-pointer select-none', className)} {...props}>
        <div className="flex items-center gap-[var(--spacing-1)]">
          {children}
          {sortable && sortDirection && (
            <svg
              className={cn('h-4 w-4', sortDirection === 'desc' && 'rotate-180')}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          )}
        </div>
      </th>
    )
  }
)

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell({ className, ...props }, ref) {
    const { cellStyles } = useTable()
    return <td ref={ref} className={cn(cellStyles, className)} {...props} />
  }
)

export const TableCaption = forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  function TableCaption({ className, ...props }, ref) {
    const { captionStyles } = useTable()
    return <caption ref={ref} className={cn(captionStyles, className)} {...props} />
  }
)
