import { Card } from '@/components/layout/Card/Card'
import { Badge } from '@/components/data-display/Badge/Badge'
import { HStack, VStack } from '@/components/layout/Stack/Stack'

export function OverviewPage() {
  return (
    <div className="space-y-[var(--spacing-8)]">
      <div>
        <h2 className="text-[var(--text-3xl)] font-[var(--font-bold)] text-[var(--color-text-primary)]">
          Design System Dashboard
        </h2>
        <p className="mt-[var(--spacing-2)] text-[var(--text-lg)] text-[var(--color-text-secondary)]">
          A comprehensive component library built with React, TypeScript, and Tailwind CSS v4.
        </p>
      </div>

      <div className="grid gap-[var(--gap-lg)] md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <VStack spacing="sm" align="start">
            <Badge variant="default">32</Badge>
            <h3 className="text-[var(--text-lg)] font-[var(--font-semibold)]">Components</h3>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              Production-ready UI components across 5 categories
            </p>
          </VStack>
        </Card>

        <Card>
          <VStack spacing="sm" align="start">
            <Badge variant="success">3</Badge>
            <h3 className="text-[var(--text-lg)] font-[var(--font-semibold)]">Themes</h3>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              Light, Dark, and Brand A theme variants
            </p>
          </VStack>
        </Card>

        <Card>
          <VStack spacing="sm" align="start">
            <Badge variant="warning">6</Badge>
            <h3 className="text-[var(--text-lg)] font-[var(--font-semibold)]">Token Categories</h3>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              Colors, typography, spacing, shadows, borders, animations
            </p>
          </VStack>
        </Card>
      </div>

      <Card>
        <h3 className="text-[var(--text-xl)] font-[var(--font-semibold)] mb-[var(--spacing-4)]">
          Key Principles
        </h3>
        <div className="grid gap-[var(--gap-lg)] md:grid-cols-2">
          <VStack spacing="sm" align="start">
            <h4 className="font-[var(--font-medium)]">Externalized Styles</h4>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              All design decisions live in CSS token files
            </p>
          </VStack>
          <VStack spacing="sm" align="start">
            <h4 className="font-[var(--font-medium)]">Humble Components</h4>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              TSX contains markup + binding only; logic in custom hooks
            </p>
          </VStack>
          <VStack spacing="sm" align="start">
            <h4 className="font-[var(--font-medium)]">Semantic Tokens</h4>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              Components reference semantic tokens, not primitives
            </p>
          </VStack>
          <VStack spacing="sm" align="start">
            <h4 className="font-[var(--font-medium)]">No Magic Numbers</h4>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              Zero inline styles, hex codes, or pixel values in components
            </p>
          </VStack>
        </div>
      </Card>

      <Card>
        <h3 className="text-[var(--text-xl)] font-[var(--font-semibold)] mb-[var(--spacing-4)]">
          Component Categories
        </h3>
        <HStack spacing="sm" wrap>
          <Badge>Forms (10)</Badge>
          <Badge variant="secondary">Feedback (6)</Badge>
          <Badge variant="success">Navigation (6)</Badge>
          <Badge variant="warning">Layout (5)</Badge>
          <Badge variant="error">Data Display (5)</Badge>
        </HStack>
      </Card>
    </div>
  )
}
