import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { StackDirection, StackSpacing, StackAlign, StackJustify } from './Stack.types'

const directionStyles: Record<StackDirection, string> = {
  horizontal: 'flex-row',
  vertical: 'flex-col',
}

const spacingStyles: Record<StackSpacing, string> = {
  xs: 'gap-[var(--gap-xs)]',
  sm: 'gap-[var(--gap-sm)]',
  md: 'gap-[var(--gap-md)]',
  lg: 'gap-[var(--gap-lg)]',
  xl: 'gap-[var(--gap-xl)]',
}

const alignStyles: Record<StackAlign, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
}

const justifyStyles: Record<StackJustify, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
}

interface UseStackOptions {
  direction?: StackDirection
  spacing?: StackSpacing
  align?: StackAlign
  justify?: StackJustify
  wrap?: boolean
  className?: string
}

export function useStack({
  direction = 'vertical',
  spacing = 'md',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
}: UseStackOptions) {
  const stackClasses = useMemo(() => {
    return cn(
      'flex',
      directionStyles[direction],
      spacingStyles[spacing],
      alignStyles[align],
      justifyStyles[justify],
      wrap && 'flex-wrap',
      className
    )
  }, [direction, spacing, align, justify, wrap, className])

  return { stackClasses }
}
