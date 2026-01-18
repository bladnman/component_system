import { HStack, VStack } from '@/components/layout/Stack/Stack'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack as VStackContainer } from '@/components/layout/Stack/Stack'

export function StackPage() {
  const Box = ({ children }: { children: React.ReactNode }) => (
    <div className="bg-[var(--color-primary-light)] text-[var(--color-primary)] p-4 rounded-[var(--radius-md)] text-center">
      {children}
    </div>
  )

  return (
    <VStackContainer spacing="lg">
      <PreviewCard title="Horizontal Stack (HStack)">
        <HStack spacing="md">
          <Box>Item 1</Box>
          <Box>Item 2</Box>
          <Box>Item 3</Box>
        </HStack>
      </PreviewCard>

      <CodeSnippet
        code={`<HStack spacing="md">
  <Box>Item 1</Box>
  <Box>Item 2</Box>
  <Box>Item 3</Box>
</HStack>`}
      />

      <PreviewCard title="Vertical Stack (VStack)">
        <VStack spacing="md" align="start">
          <Box>Item 1</Box>
          <Box>Item 2</Box>
          <Box>Item 3</Box>
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<VStack spacing="md" align="start">
  <Box>Item 1</Box>
  <Box>Item 2</Box>
  <Box>Item 3</Box>
</VStack>`}
      />

      <PreviewCard title="Spacing Options">
        <VStack spacing="lg">
          <div>
            <p className="mb-2 text-[var(--text-sm)] text-[var(--color-text-secondary)]">spacing="xs"</p>
            <HStack spacing="xs">
              <Box>1</Box>
              <Box>2</Box>
              <Box>3</Box>
            </HStack>
          </div>
          <div>
            <p className="mb-2 text-[var(--text-sm)] text-[var(--color-text-secondary)]">spacing="md"</p>
            <HStack spacing="md">
              <Box>1</Box>
              <Box>2</Box>
              <Box>3</Box>
            </HStack>
          </div>
          <div>
            <p className="mb-2 text-[var(--text-sm)] text-[var(--color-text-secondary)]">spacing="xl"</p>
            <HStack spacing="xl">
              <Box>1</Box>
              <Box>2</Box>
              <Box>3</Box>
            </HStack>
          </div>
        </VStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Stack spacing="xs">...</Stack>
<Stack spacing="sm">...</Stack>
<Stack spacing="md">...</Stack>
<Stack spacing="lg">...</Stack>
<Stack spacing="xl">...</Stack>`}
      />

      <PreviewCard title="Alignment">
        <HStack spacing="md" align="center" justify="between" className="w-full p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)]">
          <Box>Start</Box>
          <Box>Center</Box>
          <Box>End</Box>
        </HStack>
      </PreviewCard>

      <CodeSnippet
        code={`<HStack spacing="md" align="center" justify="between">
  <Box>Start</Box>
  <Box>Center</Box>
  <Box>End</Box>
</HStack>`}
      />
    </VStackContainer>
  )
}
