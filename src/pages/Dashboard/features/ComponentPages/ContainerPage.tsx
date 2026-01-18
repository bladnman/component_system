import { Container } from '@/components/layout/Container/Container'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function ContainerPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Container Sizes">
        <VStack spacing="md" className="w-full">
          <div className="bg-[var(--color-surface-secondary)] p-2 rounded">
            <Container size="sm" className="bg-[var(--color-primary-light)] p-4 rounded">
              Small Container (max-width: sm)
            </Container>
          </div>
          <div className="bg-[var(--color-surface-secondary)] p-2 rounded">
            <Container size="md" className="bg-[var(--color-primary-light)] p-4 rounded">
              Medium Container (max-width: md)
            </Container>
          </div>
          <div className="bg-[var(--color-surface-secondary)] p-2 rounded">
            <Container size="lg" className="bg-[var(--color-primary-light)] p-4 rounded">
              Large Container (max-width: lg)
            </Container>
          </div>
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Container size="sm">Small Container</Container>
<Container size="md">Medium Container</Container>
<Container size="lg">Large Container</Container>
<Container size="xl">Extra Large Container</Container>
<Container size="full">Full Width Container</Container>`}
      />
    </VStack>
  )
}
