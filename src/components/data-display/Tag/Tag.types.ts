import type { HTMLAttributes } from 'react'

export type TagVariant = 'default' | 'primary' | 'success' | 'warning' | 'error'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant
  removable?: boolean
  onRemove?: () => void
}
