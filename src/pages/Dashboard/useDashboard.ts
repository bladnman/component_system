import { useState, useCallback } from 'react'

export type ComponentId =
  | 'button'
  | 'input'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'slider'
  | 'form-field'
  | 'alert'
  | 'toast'
  | 'progress'
  | 'skeleton'
  | 'spinner'
  | 'modal'
  | 'tabs'
  | 'breadcrumb'
  | 'pagination'
  | 'nav-link'
  | 'menu'
  | 'dropdown-menu'
  | 'card'
  | 'divider'
  | 'container'
  | 'stack'
  | 'accordion'
  | 'badge'
  | 'avatar'
  | 'table'
  | 'tag'
  | 'tooltip'
  | 'overview'
  | 'showcase'

export interface ComponentInfo {
  id: ComponentId
  name: string
  description: string
  category: 'forms' | 'feedback' | 'navigation' | 'layout' | 'data-display' | 'overview'
}

export const COMPONENTS: ComponentInfo[] = [
  { id: 'overview', name: 'Overview', description: 'Design system overview', category: 'overview' },
  { id: 'showcase', name: 'All Components', description: 'View all components at a glance', category: 'overview' },
  { id: 'button', name: 'Button', description: 'Interactive button with variants', category: 'forms' },
  { id: 'input', name: 'Input', description: 'Text input field', category: 'forms' },
  { id: 'textarea', name: 'Textarea', description: 'Multi-line text input', category: 'forms' },
  { id: 'select', name: 'Select', description: 'Dropdown selection', category: 'forms' },
  { id: 'checkbox', name: 'Checkbox', description: 'Binary choice input', category: 'forms' },
  { id: 'radio', name: 'Radio', description: 'Single choice from group', category: 'forms' },
  { id: 'switch', name: 'Switch', description: 'Toggle control', category: 'forms' },
  { id: 'slider', name: 'Slider', description: 'Range input', category: 'forms' },
  { id: 'form-field', name: 'FormField', description: 'Form field wrapper', category: 'forms' },
  { id: 'alert', name: 'Alert', description: 'Inline notification', category: 'feedback' },
  { id: 'toast', name: 'Toast', description: 'Temporary notification', category: 'feedback' },
  { id: 'progress', name: 'Progress', description: 'Progress indicator', category: 'feedback' },
  { id: 'skeleton', name: 'Skeleton', description: 'Loading placeholder', category: 'feedback' },
  { id: 'spinner', name: 'Spinner', description: 'Loading spinner', category: 'feedback' },
  { id: 'modal', name: 'Modal', description: 'Dialog overlay', category: 'feedback' },
  { id: 'tabs', name: 'Tabs', description: 'Tabbed interface', category: 'navigation' },
  { id: 'breadcrumb', name: 'Breadcrumb', description: 'Navigation trail', category: 'navigation' },
  { id: 'pagination', name: 'Pagination', description: 'Page navigation', category: 'navigation' },
  { id: 'nav-link', name: 'NavLink', description: 'Navigation link', category: 'navigation' },
  { id: 'menu', name: 'Menu', description: 'Navigation menu', category: 'navigation' },
  { id: 'dropdown-menu', name: 'DropdownMenu', description: 'Dropdown menu', category: 'navigation' },
  { id: 'card', name: 'Card', description: 'Content container', category: 'layout' },
  { id: 'divider', name: 'Divider', description: 'Visual separator', category: 'layout' },
  { id: 'container', name: 'Container', description: 'Layout container', category: 'layout' },
  { id: 'stack', name: 'Stack', description: 'Flex layout utility', category: 'layout' },
  { id: 'accordion', name: 'Accordion', description: 'Collapsible sections', category: 'layout' },
  { id: 'badge', name: 'Badge', description: 'Status indicator', category: 'data-display' },
  { id: 'avatar', name: 'Avatar', description: 'User representation', category: 'data-display' },
  { id: 'table', name: 'Table', description: 'Data table', category: 'data-display' },
  { id: 'tag', name: 'Tag', description: 'Labeled element', category: 'data-display' },
  { id: 'tooltip', name: 'Tooltip', description: 'Contextual information', category: 'data-display' },
]

export function useDashboard() {
  const [activeComponent, setActiveComponent] = useState<ComponentId>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev)
  }, [])

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => !prev)
  }, [])

  const componentsByCategory = COMPONENTS.reduce(
    (acc, component) => {
      if (!acc[component.category]) {
        acc[component.category] = []
      }
      acc[component.category].push(component)
      return acc
    },
    {} as Record<string, ComponentInfo[]>
  )

  const activeComponentInfo = COMPONENTS.find((c) => c.id === activeComponent)

  return {
    activeComponent,
    setActiveComponent,
    activeComponentInfo,
    componentsByCategory,
    sidebarOpen,
    toggleSidebar,
    sidebarCollapsed,
    toggleSidebarCollapsed,
  }
}
