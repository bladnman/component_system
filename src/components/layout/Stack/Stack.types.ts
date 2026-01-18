import type { HTMLAttributes } from 'react'

export type StackDirection = 'horizontal' | 'vertical'
export type StackSpacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline'
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: StackDirection
  spacing?: StackSpacing
  align?: StackAlign
  justify?: StackJustify
  wrap?: boolean
}
