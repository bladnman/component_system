import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/navigation/Tabs/Tabs'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function TabsPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Default Tabs">
        <Tabs defaultValue="tab1" className="w-full">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">Content for Tab 1</TabsContent>
          <TabsContent value="tab2">Content for Tab 2</TabsContent>
          <TabsContent value="tab3">Content for Tab 3</TabsContent>
        </Tabs>
      </PreviewCard>

      <CodeSnippet
        code={`<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content for Tab 1</TabsContent>
  <TabsContent value="tab2">Content for Tab 2</TabsContent>
  <TabsContent value="tab3">Content for Tab 3</TabsContent>
</Tabs>`}
      />

      <PreviewCard title="Pills Variant">
        <Tabs variant="pills" defaultValue="tab1" className="w-full">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">Content for Tab 1</TabsContent>
          <TabsContent value="tab2">Content for Tab 2</TabsContent>
          <TabsContent value="tab3">Content for Tab 3</TabsContent>
        </Tabs>
      </PreviewCard>

      <CodeSnippet code={`<Tabs variant="pills" defaultValue="tab1">...</Tabs>`} />

      <PreviewCard title="Underline Variant">
        <Tabs variant="underline" defaultValue="tab1" className="w-full">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">Content for Tab 1</TabsContent>
          <TabsContent value="tab2">Content for Tab 2</TabsContent>
          <TabsContent value="tab3">Content for Tab 3</TabsContent>
        </Tabs>
      </PreviewCard>

      <CodeSnippet code={`<Tabs variant="underline" defaultValue="tab1">...</Tabs>`} />
    </VStack>
  )
}
