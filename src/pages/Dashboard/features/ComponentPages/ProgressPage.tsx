import { Progress } from '@/components/feedback/Progress/Progress'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function ProgressPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Determinate Progress">
        <VStack spacing="md" className="w-full">
          <div>
            <p className="mb-2 text-[var(--text-sm)]">25%</p>
            <Progress value={25} />
          </div>
          <div>
            <p className="mb-2 text-[var(--text-sm)]">50%</p>
            <Progress value={50} />
          </div>
          <div>
            <p className="mb-2 text-[var(--text-sm)]">75%</p>
            <Progress value={75} />
          </div>
          <div>
            <p className="mb-2 text-[var(--text-sm)]">100%</p>
            <Progress value={100} />
          </div>
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Progress value={25} />
<Progress value={50} />
<Progress value={75} />
<Progress value={100} />`}
      />

      <PreviewCard title="Indeterminate">
        <Progress indeterminate className="w-full" />
      </PreviewCard>

      <CodeSnippet code={`<Progress indeterminate />`} />
    </VStack>
  )
}
