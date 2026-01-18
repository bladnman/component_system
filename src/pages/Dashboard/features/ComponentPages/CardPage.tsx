import { Card, CardHeader, CardContent, CardFooter } from '@/components/layout/Card/Card'
import { Button } from '@/components/forms/Button/Button'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack, HStack } from '@/components/layout/Stack/Stack'

export function CardPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Variants">
        <HStack spacing="md" wrap>
          <Card className="w-64">
            <CardHeader>
              <h4 className="font-[var(--font-semibold)]">Default Card</h4>
            </CardHeader>
            <CardContent>Card with default styling.</CardContent>
          </Card>
          <Card variant="elevated" className="w-64">
            <CardHeader>
              <h4 className="font-[var(--font-semibold)]">Elevated Card</h4>
            </CardHeader>
            <CardContent>Card with elevated shadow.</CardContent>
          </Card>
          <Card variant="outlined" className="w-64">
            <CardHeader>
              <h4 className="font-[var(--font-semibold)]">Outlined Card</h4>
            </CardHeader>
            <CardContent>Card with border only.</CardContent>
          </Card>
        </HStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Card>Default Card</Card>
<Card variant="elevated">Elevated Card</Card>
<Card variant="outlined">Outlined Card</Card>`}
      />

      <PreviewCard title="Interactive Card">
        <Card interactive className="w-64 cursor-pointer">
          <CardHeader>
            <h4 className="font-[var(--font-semibold)]">Interactive Card</h4>
          </CardHeader>
          <CardContent>Hover to see the effect.</CardContent>
        </Card>
      </PreviewCard>

      <CodeSnippet
        code={`<Card interactive>
  <CardHeader>
    <h4>Interactive Card</h4>
  </CardHeader>
  <CardContent>Hover to see the effect.</CardContent>
</Card>`}
      />

      <PreviewCard title="With Footer">
        <Card className="w-64">
          <CardHeader>
            <h4 className="font-[var(--font-semibold)]">Card with Footer</h4>
          </CardHeader>
          <CardContent>Some content here.</CardContent>
          <CardFooter>
            <Button size="sm">Action</Button>
          </CardFooter>
        </Card>
      </PreviewCard>

      <CodeSnippet
        code={`<Card>
  <CardHeader>
    <h4>Card with Footer</h4>
  </CardHeader>
  <CardContent>Some content here.</CardContent>
  <CardFooter>
    <Button size="sm">Action</Button>
  </CardFooter>
</Card>`}
      />
    </VStack>
  )
}
