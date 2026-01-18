import type { HTMLAttributes } from 'react'

export type BadgeVariant = 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'outline'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}
