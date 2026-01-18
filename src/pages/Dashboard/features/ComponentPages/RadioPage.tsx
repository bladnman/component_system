import { RadioGroup, Radio } from '@/components/forms/Radio/Radio'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function RadioPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Radio Group">
        <RadioGroup defaultValue="option1">
          <Radio value="option1" label="Option 1" />
          <Radio value="option2" label="Option 2" />
          <Radio value="option3" label="Option 3" />
        </RadioGroup>
      </PreviewCard>

      <CodeSnippet
        code={`<RadioGroup defaultValue="option1">
  <Radio value="option1" label="Option 1" />
  <Radio value="option2" label="Option 2" />
  <Radio value="option3" label="Option 3" />
</RadioGroup>`}
      />

      <PreviewCard title="Horizontal Layout">
        <RadioGroup defaultValue="small" className="flex flex-row gap-4">
          <Radio value="small" label="Small" />
          <Radio value="medium" label="Medium" />
          <Radio value="large" label="Large" />
        </RadioGroup>
      </PreviewCard>

      <CodeSnippet
        code={`<RadioGroup defaultValue="small" className="flex flex-row gap-4">
  <Radio value="small" label="Small" />
  <Radio value="medium" label="Medium" />
  <Radio value="large" label="Large" />
</RadioGroup>`}
      />
    </VStack>
  )
}
