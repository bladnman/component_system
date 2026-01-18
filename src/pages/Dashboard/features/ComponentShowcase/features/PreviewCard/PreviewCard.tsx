import { Card } from '@/components/layout/Card/Card'
import type { ReactNode } from 'react'

interface PreviewCardProps {
  title?: string
  children: ReactNode
}

export function PreviewCard({ title, children }: PreviewCardProps) {
  return (
    <Card className="mb-[var(--spacing-6)]">
      {title && (
        <h3 className="text-[var(--text-lg)] font-[var(--font-semibold)] text-[var(--color-text-primary)] mb-[var(--spacing-4)]">
          {title}
        </h3>
      )}
      <div className="flex flex-wrap items-center gap-[var(--gap-md)]">{children}</div>
    </Card>
  )
}
