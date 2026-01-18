import { Avatar, AvatarImage, AvatarFallback } from '@/components/data-display/Avatar/Avatar'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack, HStack } from '@/components/layout/Stack/Stack'

export function AvatarPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Sizes">
        <Avatar size="xs">
          <AvatarFallback>XS</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>SM</AvatarFallback>
        </Avatar>
        <Avatar size="md">
          <AvatarFallback>MD</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>LG</AvatarFallback>
        </Avatar>
        <Avatar size="xl">
          <AvatarFallback>XL</AvatarFallback>
        </Avatar>
      </PreviewCard>

      <CodeSnippet
        code={`<Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
<Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
<Avatar size="md"><AvatarFallback>MD</AvatarFallback></Avatar>
<Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
<Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>`}
      />

      <PreviewCard title="With Image">
        <Avatar size="lg">
          <AvatarImage src="https://github.com/shadcn.png" alt="User" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </PreviewCard>

      <CodeSnippet
        code={`<Avatar size="lg">
  <AvatarImage src="https://example.com/avatar.jpg" alt="User" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>`}
      />

      <PreviewCard title="Fallback with Initials">
        <HStack spacing="md">
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>XY</AvatarFallback>
          </Avatar>
        </HStack>
      </PreviewCard>

      <CodeSnippet
        code={`<Avatar>
  <AvatarFallback>JD</AvatarFallback>
</Avatar>`}
      />
    </VStack>
  )
}
