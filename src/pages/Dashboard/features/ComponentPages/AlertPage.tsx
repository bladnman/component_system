import { Alert } from '@/components/feedback/Alert/Alert'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function AlertPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Variants">
        <VStack spacing="md" className="w-full">
          <Alert variant="info" title="Information">
            This is an informational alert message.
          </Alert>
          <Alert variant="success" title="Success">
            Your changes have been saved successfully.
          </Alert>
          <Alert variant="warning" title="Warning">
            Please review your input before proceeding.
          </Alert>
          <Alert variant="error" title="Error">
            An error occurred while processing your request.
          </Alert>
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Alert variant="info" title="Information">
  This is an informational alert message.
</Alert>
<Alert variant="success" title="Success">
  Your changes have been saved successfully.
</Alert>
<Alert variant="warning" title="Warning">
  Please review your input before proceeding.
</Alert>
<Alert variant="error" title="Error">
  An error occurred while processing your request.
</Alert>`}
      />

      <PreviewCard title="Dismissible">
        <Alert variant="info" title="Dismissible Alert" dismissible onDismiss={() => {}}>
          Click the X to dismiss this alert.
        </Alert>
      </PreviewCard>

      <CodeSnippet
        code={`<Alert variant="info" title="Dismissible Alert" dismissible onDismiss={handleDismiss}>
  Click the X to dismiss this alert.
</Alert>`}
      />
    </VStack>
  )
}
