import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage as BreadcrumbPageComponent } from '@/components/navigation/Breadcrumb/Breadcrumb'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function BreadcrumbPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPageComponent>Current Page</BreadcrumbPageComponent>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </PreviewCard>

      <CodeSnippet
        code={`<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="#">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="#">Products</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPageComponent>Current Page</BreadcrumbPageComponent>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`}
      />
    </VStack>
  )
}
