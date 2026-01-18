import { Menu, MenuItem, MenuDivider } from '@/components/navigation/Menu/Menu'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function MenuPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Vertical Menu">
        <Menu orientation="vertical" className="w-48 border border-[var(--color-border)] rounded-[var(--radius-lg)] p-2">
          <MenuItem isActive>Dashboard</MenuItem>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
          <MenuDivider />
          <MenuItem>Logout</MenuItem>
        </Menu>
      </PreviewCard>

      <CodeSnippet
        code={`<Menu orientation="vertical">
  <MenuItem isActive>Dashboard</MenuItem>
  <MenuItem>Profile</MenuItem>
  <MenuItem>Settings</MenuItem>
  <MenuDivider />
  <MenuItem>Logout</MenuItem>
</Menu>`}
      />

      <PreviewCard title="Horizontal Menu">
        <Menu orientation="horizontal">
          <MenuItem isActive>Home</MenuItem>
          <MenuItem>Products</MenuItem>
          <MenuItem>About</MenuItem>
          <MenuItem>Contact</MenuItem>
        </Menu>
      </PreviewCard>

      <CodeSnippet
        code={`<Menu orientation="horizontal">
  <MenuItem isActive>Home</MenuItem>
  <MenuItem>Products</MenuItem>
  <MenuItem>About</MenuItem>
  <MenuItem>Contact</MenuItem>
</Menu>`}
      />
    </VStack>
  )
}
