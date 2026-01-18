import { NavLink } from '@/components/navigation/NavLink/NavLink'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function NavLinkPage() {
  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic NavLink">
        <NavLink href="#">Home</NavLink>
        <NavLink href="#">About</NavLink>
        <NavLink href="#" isActive>Products</NavLink>
        <NavLink href="#">Contact</NavLink>
      </PreviewCard>

      <CodeSnippet
        code={`<NavLink href="#">Home</NavLink>
<NavLink href="#">About</NavLink>
<NavLink href="#" isActive>Products</NavLink>
<NavLink href="#">Contact</NavLink>`}
      />

      <PreviewCard title="With Icons">
        <NavLink
          href="#"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
          }
        >
          Home
        </NavLink>
        <NavLink
          href="#"
          isActive
          icon={
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
            </svg>
          }
        >
          Dashboard
        </NavLink>
      </PreviewCard>

      <CodeSnippet
        code={`<NavLink href="#" icon={<HomeIcon />}>Home</NavLink>
<NavLink href="#" isActive icon={<DashboardIcon />}>Dashboard</NavLink>`}
      />
    </VStack>
  )
}
