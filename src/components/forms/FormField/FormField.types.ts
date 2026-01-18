import type { HTMLAttributes, ReactNode } from 'react'

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  label?: string
  htmlFor?: string
  error?: string
  description?: string
  required?: boolean
  children: ReactNode
}
