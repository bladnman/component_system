import { Skeleton } from '@/components/feedback/Skeleton/Skeleton'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack, HStack } from '@/components/layout/Stack/Stack'

export function SkeletonPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Variants">
        <VStack spacing="md" className="w-full">
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Skeleton variant="text" width="100%" />
<Skeleton variant="text" width="80%" />
<Skeleton variant="text" width="60%" />`}
      />

      <PreviewCard title="Circular">
        <HStack spacing="md">
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="circular" width={56} height={56} />
          <Skeleton variant="circular" width={72} height={72} />
        </HStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Skeleton variant="circular" width={40} height={40} />
<Skeleton variant="circular" width={56} height={56} />
<Skeleton variant="circular" width={72} height={72} />`}
      />

      <PreviewCard title="Rectangular">
        <Skeleton variant="rectangular" width="100%" height={120} />
      </PreviewCard>

      <CodeSnippet code={`<Skeleton variant="rectangular" width="100%" height={120} />`} />

      <PreviewCard title="Card Loading State">
        <div className="w-full max-w-sm p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)]">
          <HStack spacing="md" align="start">
            <Skeleton variant="circular" width={48} height={48} />
            <VStack spacing="sm" className="flex-1">
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </VStack>
          </HStack>
          <Skeleton variant="rectangular" width="100%" height={100} className="mt-4" />
        </div>
      </PreviewCard>
    </VStack>
  )
}
