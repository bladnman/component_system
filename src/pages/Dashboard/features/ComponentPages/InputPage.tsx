import { Input } from '@/components/forms/Input/Input'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function InputPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Input">
        <Input placeholder="Enter text..." />
      </PreviewCard>

      <CodeSnippet code={`<Input placeholder="Enter text..." />`} />

      <PreviewCard title="Sizes">
        <Input size="sm" placeholder="Small" />
        <Input size="md" placeholder="Medium" />
        <Input size="lg" placeholder="Large" />
      </PreviewCard>

      <CodeSnippet
        code={`<Input size="sm" placeholder="Small" />
<Input size="md" placeholder="Medium" />
<Input size="lg" placeholder="Large" />`}
      />

      <PreviewCard title="With Error">
        <Input error errorMessage="This field is required" placeholder="With error" />
      </PreviewCard>

      <CodeSnippet
        code={`<Input error errorMessage="This field is required" placeholder="With error" />`}
      />

      <PreviewCard title="Disabled">
        <Input disabled placeholder="Disabled input" />
      </PreviewCard>

      <CodeSnippet code={`<Input disabled placeholder="Disabled input" />`} />

      <PreviewCard title="Input Types">
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Input type="number" placeholder="Number" />
      </PreviewCard>

      <CodeSnippet
        code={`<Input type="email" placeholder="Email" />
<Input type="password" placeholder="Password" />
<Input type="number" placeholder="Number" />`}
      />
    </VStack>
  )
}
