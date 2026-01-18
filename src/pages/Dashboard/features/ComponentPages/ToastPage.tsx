import { Toast } from '@/components/feedback/Toast/Toast'
import { Button } from '@/components/forms/Button/Button'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function ToastPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Variants">
        <VStack spacing="md" className="w-full">
          <Toast variant="info" title="Info" description="This is an info toast." />
          <Toast variant="success" title="Success" description="Operation completed successfully." />
          <Toast variant="warning" title="Warning" description="Please review your changes." />
          <Toast variant="error" title="Error" description="Something went wrong." />
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Toast variant="info" title="Info" description="This is an info toast." />
<Toast variant="success" title="Success" description="Operation completed successfully." />
<Toast variant="warning" title="Warning" description="Please review your changes." />
<Toast variant="error" title="Error" description="Something went wrong." />`}
      />

      <PreviewCard title="With Action">
        <Toast
          variant="info"
          title="Update Available"
          description="A new version is ready to install."
          action={<Button size="sm" variant="outline">Update</Button>}
          onClose={() => {}}
        />
      </PreviewCard>

      <CodeSnippet
        code={`<Toast
  variant="info"
  title="Update Available"
  description="A new version is ready to install."
  action={<Button size="sm" variant="outline">Update</Button>}
  onClose={handleClose}
/>`}
      />
    </VStack>
  )
}
