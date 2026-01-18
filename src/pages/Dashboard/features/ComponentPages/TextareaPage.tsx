import { Textarea } from '@/components/forms/Textarea/Textarea'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function TextareaPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Textarea">
        <Textarea placeholder="Enter your message..." className="w-full" />
      </PreviewCard>

      <CodeSnippet code={`<Textarea placeholder="Enter your message..." />`} />

      <PreviewCard title="With Error">
        <Textarea error errorMessage="Message is required" placeholder="With error" className="w-full" />
      </PreviewCard>

      <CodeSnippet
        code={`<Textarea error errorMessage="Message is required" placeholder="With error" />`}
      />

      <PreviewCard title="Resize Options">
        <Textarea resize="none" placeholder="No resize" className="w-full" />
        <Textarea resize="vertical" placeholder="Vertical resize" className="w-full" />
        <Textarea resize="both" placeholder="Both directions" className="w-full" />
      </PreviewCard>

      <CodeSnippet
        code={`<Textarea resize="none" placeholder="No resize" />
<Textarea resize="vertical" placeholder="Vertical resize" />
<Textarea resize="both" placeholder="Both directions" />`}
      />
    </VStack>
  )
}
