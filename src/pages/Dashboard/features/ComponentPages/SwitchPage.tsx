import { useState } from 'react'
import { Switch } from '@/components/forms/Switch/Switch'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function SwitchPage() {
  const [enabled, setEnabled] = useState(false)

  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Switch">
        <Switch
          checked={enabled}
          onCheckedChange={setEnabled}
          label="Enable notifications"
        />
      </PreviewCard>

      <CodeSnippet
        code={`<Switch
  checked={enabled}
  onCheckedChange={setEnabled}
  label="Enable notifications"
/>`}
      />

      <PreviewCard title="States">
        <Switch label="Off" />
        <Switch checked label="On" />
        <Switch disabled label="Disabled" />
      </PreviewCard>

      <CodeSnippet
        code={`<Switch label="Off" />
<Switch checked label="On" />
<Switch disabled label="Disabled" />`}
      />
    </VStack>
  )
}
