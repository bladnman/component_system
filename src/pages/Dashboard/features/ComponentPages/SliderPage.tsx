import { useState } from 'react'
import { Slider } from '@/components/forms/Slider/Slider'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function SliderPage() {
  const [value, setValue] = useState([50])

  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Slider">
        <div className="w-full max-w-sm">
          <Slider value={value} onValueChange={setValue} max={100} step={1} />
          <p className="mt-2 text-[var(--text-sm)] text-[var(--color-text-secondary)]">
            Value: {value[0]}
          </p>
        </div>
      </PreviewCard>

      <CodeSnippet
        code={`<Slider value={value} onValueChange={setValue} max={100} step={1} />`}
      />

      <PreviewCard title="Custom Range">
        <div className="w-full max-w-sm">
          <Slider defaultValue={[25]} max={100} step={5} />
        </div>
      </PreviewCard>

      <CodeSnippet code={`<Slider defaultValue={[25]} max={100} step={5} />`} />

      <PreviewCard title="Disabled">
        <div className="w-full max-w-sm">
          <Slider defaultValue={[50]} disabled />
        </div>
      </PreviewCard>

      <CodeSnippet code={`<Slider defaultValue={[50]} disabled />`} />
    </VStack>
  )
}
