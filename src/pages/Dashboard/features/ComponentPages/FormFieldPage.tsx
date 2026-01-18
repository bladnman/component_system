import { FormField } from '@/components/forms/FormField/FormField'
import { Input } from '@/components/forms/Input/Input'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function FormFieldPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Form Field">
        <FormField label="Email" htmlFor="email" className="w-full max-w-sm">
          <Input id="email" type="email" placeholder="Enter your email" />
        </FormField>
      </PreviewCard>

      <CodeSnippet
        code={`<FormField label="Email" htmlFor="email">
  <Input id="email" type="email" placeholder="Enter your email" />
</FormField>`}
      />

      <PreviewCard title="Required Field">
        <FormField label="Username" htmlFor="username" required className="w-full max-w-sm">
          <Input id="username" placeholder="Enter username" />
        </FormField>
      </PreviewCard>

      <CodeSnippet
        code={`<FormField label="Username" htmlFor="username" required>
  <Input id="username" placeholder="Enter username" />
</FormField>`}
      />

      <PreviewCard title="With Description">
        <FormField
          label="Password"
          htmlFor="password"
          description="Must be at least 8 characters"
          className="w-full max-w-sm"
        >
          <Input id="password" type="password" placeholder="Enter password" />
        </FormField>
      </PreviewCard>

      <CodeSnippet
        code={`<FormField
  label="Password"
  htmlFor="password"
  description="Must be at least 8 characters"
>
  <Input id="password" type="password" />
</FormField>`}
      />

      <PreviewCard title="With Error">
        <FormField
          label="Email"
          htmlFor="email-error"
          error="Please enter a valid email address"
          className="w-full max-w-sm"
        >
          <Input id="email-error" type="email" error placeholder="Enter email" />
        </FormField>
      </PreviewCard>

      <CodeSnippet
        code={`<FormField
  label="Email"
  htmlFor="email"
  error="Please enter a valid email address"
>
  <Input id="email" type="email" error />
</FormField>`}
      />
    </VStack>
  )
}
