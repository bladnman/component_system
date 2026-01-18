import { Spinner } from '@/components/feedback/Spinner/Spinner'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function SpinnerPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Sizes">
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </PreviewCard>

      <CodeSnippet
        code={`<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />`}
      />
    </VStack>
  )
}
