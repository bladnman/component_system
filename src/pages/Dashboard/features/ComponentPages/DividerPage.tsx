import { Divider } from '@/components/layout/Divider/Divider'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack, HStack } from '@/components/layout/Stack/Stack'

export function DividerPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Horizontal Divider">
        <VStack spacing="md" className="w-full">
          <p>Content above</p>
          <Divider />
          <p>Content below</p>
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<p>Content above</p>
<Divider />
<p>Content below</p>`}
      />

      <PreviewCard title="Vertical Divider">
        <HStack spacing="md" align="center" className="h-12">
          <span>Left</span>
          <Divider orientation="vertical" />
          <span>Right</span>
        </HStack>
      </PreviewCard>

      <CodeSnippet
        code={`<HStack spacing="md" align="center">
  <span>Left</span>
  <Divider orientation="vertical" />
  <span>Right</span>
</HStack>`}
      />
    </VStack>
  )
}
