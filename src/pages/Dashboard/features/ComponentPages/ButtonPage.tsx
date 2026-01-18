import { useState } from 'react'
import { Button } from '@/components/forms/Button/Button'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function ButtonPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadingClick = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <VStack spacing="lg">
      <PreviewCard title="Variants">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </PreviewCard>

      <CodeSnippet
        code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>`}
      />

      <PreviewCard title="Sizes">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </PreviewCard>

      <CodeSnippet
        code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
      />

      <PreviewCard title="States">
        <Button disabled>Disabled</Button>
        <Button isLoading={isLoading} onClick={handleLoadingClick}>
          {isLoading ? 'Loading...' : 'Click to Load'}
        </Button>
      </PreviewCard>

      <CodeSnippet
        code={`<Button disabled>Disabled</Button>
<Button isLoading={isLoading}>Loading...</Button>`}
      />

      <PreviewCard title="Full Width">
        <div className="w-full">
          <Button fullWidth>Full Width Button</Button>
        </div>
      </PreviewCard>

      <CodeSnippet code={`<Button fullWidth>Full Width Button</Button>`} />
    </VStack>
  )
}
