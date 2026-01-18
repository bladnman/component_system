import { Tag } from '@/components/data-display/Tag/Tag'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function TagPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Variants">
        <Tag>Default</Tag>
        <Tag variant="primary">Primary</Tag>
        <Tag variant="success">Success</Tag>
        <Tag variant="warning">Warning</Tag>
        <Tag variant="error">Error</Tag>
      </PreviewCard>

      <CodeSnippet
        code={`<Tag>Default</Tag>
<Tag variant="primary">Primary</Tag>
<Tag variant="success">Success</Tag>
<Tag variant="warning">Warning</Tag>
<Tag variant="error">Error</Tag>`}
      />

      <PreviewCard title="Removable">
        <Tag removable onRemove={() => {}}>Removable Tag</Tag>
        <Tag variant="primary" removable onRemove={() => {}}>Primary</Tag>
        <Tag variant="success" removable onRemove={() => {}}>Success</Tag>
      </PreviewCard>

      <CodeSnippet
        code={`<Tag removable onRemove={handleRemove}>Removable Tag</Tag>`}
      />
    </VStack>
  )
}
