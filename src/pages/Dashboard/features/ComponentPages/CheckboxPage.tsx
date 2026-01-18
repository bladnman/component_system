import { useState } from 'react'
import { Checkbox } from '@/components/forms/Checkbox/Checkbox'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function CheckboxPage() {
  const [checked, setChecked] = useState(false)

  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Checkbox">
        <Checkbox
          checked={checked}
          onCheckedChange={(value) => setChecked(value === true)}
          label="Accept terms and conditions"
        />
      </PreviewCard>

      <CodeSnippet
        code={`<Checkbox
  checked={checked}
  onCheckedChange={setChecked}
  label="Accept terms and conditions"
/>`}
      />

      <PreviewCard title="With Description">
        <Checkbox
          label="Marketing emails"
          description="Receive emails about new products and features"
        />
      </PreviewCard>

      <CodeSnippet
        code={`<Checkbox
  label="Marketing emails"
  description="Receive emails about new products and features"
/>`}
      />

      <PreviewCard title="States">
        <Checkbox label="Unchecked" />
        <Checkbox checked label="Checked" />
        <Checkbox checked="indeterminate" label="Indeterminate" />
        <Checkbox disabled label="Disabled" />
      </PreviewCard>

      <CodeSnippet
        code={`<Checkbox label="Unchecked" />
<Checkbox checked label="Checked" />
<Checkbox checked="indeterminate" label="Indeterminate" />
<Checkbox disabled label="Disabled" />`}
      />
    </VStack>
  )
}
