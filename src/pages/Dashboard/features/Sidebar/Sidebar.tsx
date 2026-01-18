import { cn } from '@/utils/cn'
import { COMPONENT_CATEGORIES, type ComponentCategory } from '@/config/constants'
import type { ComponentId, ComponentInfo } from '../../useDashboard'
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/data-display/Tooltip/Tooltip'

interface SidebarProps {
  isOpen: boolean
  isCollapsed: boolean
  activeComponent: ComponentId
  componentsByCategory: Record<string, ComponentInfo[]>
  onSelectComponent: (id: ComponentId) => void
}

const categoryOrder: ComponentCategory[] = ['forms', 'feedback', 'navigation', 'layout', 'data-display']

// Icons for categories
const categoryIcons: Record<ComponentCategory | 'overview', React.ReactNode> = {
  overview: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  ),
  forms: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z" />
    </svg>
  ),
  feedback: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  navigation: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  ),
  layout: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  ),
  'data-display': (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  ),
}

// Icons for individual components
const componentIcons: Partial<Record<ComponentId, React.ReactNode>> = {
  overview: categoryIcons.overview,
  showcase: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
  button: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="10" x="3" y="7" rx="2" />
    </svg>
  ),
}

// Get icon for a component, falling back to category icon
function getComponentIcon(component: ComponentInfo): React.ReactNode {
  return componentIcons[component.id] || categoryIcons[component.category as ComponentCategory] || categoryIcons.overview
}

interface SidebarButtonProps {
  component: ComponentInfo
  isActive: boolean
  isCollapsed: boolean
  onClick: () => void
}

function SidebarButton({ component, isActive, isCollapsed, onClick }: SidebarButtonProps) {
  const button = (
    <button
      onClick={onClick}
      className={cn(
        'w-full rounded-[var(--radius-md)] transition-colors flex items-center',
        isCollapsed
          ? 'justify-center p-[var(--spacing-2)]'
          : 'px-[var(--spacing-3)] py-[var(--spacing-2)] text-left gap-[var(--gap-sm)]',
        isActive
          ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-tertiary)] hover:text-[var(--color-text-primary)]'
      )}
    >
      <span className="shrink-0">{getComponentIcon(component)}</span>
      {!isCollapsed && (
        <span className="text-[var(--text-sm)] font-[var(--font-medium)] truncate">
          {component.name}
        </span>
      )}
    </button>
  )

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent side="right">{component.name}</TooltipContent>
      </Tooltip>
    )
  }

  return button
}

export function Sidebar({
  isOpen,
  isCollapsed,
  activeComponent,
  componentsByCategory,
  onSelectComponent,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 transform border-r border-[var(--color-border)] bg-[var(--color-surface)] pt-16 transition-all duration-[var(--transition-normal)]',
        'lg:static lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      <nav className="h-full overflow-y-auto overflow-x-hidden p-[var(--spacing-2)]">
        <div className={cn('space-y-[var(--spacing-4)]', isCollapsed && 'space-y-[var(--spacing-2)]')}>
          {/* Overview section */}
          {componentsByCategory['overview'] && (
            <div className={cn(!isCollapsed && 'space-y-[var(--spacing-1)]')}>
              {componentsByCategory['overview'].map((component) => (
                <SidebarButton
                  key={component.id}
                  component={component}
                  isActive={activeComponent === component.id}
                  isCollapsed={isCollapsed}
                  onClick={() => onSelectComponent(component.id)}
                />
              ))}
            </div>
          )}

          {/* Divider */}
          <div className="h-px bg-[var(--color-border)]" />

          {/* Category sections */}
          {categoryOrder.map((category) => {
            const components = componentsByCategory[category]
            if (!components) return null

            return (
              <div key={category}>
                {/* Category header */}
                {isCollapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="flex justify-center p-[var(--spacing-2)] text-[var(--color-text-muted)]">
                        {categoryIcons[category]}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="right">{COMPONENT_CATEGORIES[category]}</TooltipContent>
                  </Tooltip>
                ) : (
                  <h3 className="mb-[var(--spacing-2)] px-[var(--spacing-3)] text-[var(--text-xs)] font-[var(--font-semibold)] uppercase tracking-wider text-[var(--color-text-muted)]">
                    {COMPONENT_CATEGORIES[category]}
                  </h3>
                )}
                {/* Component buttons */}
                <div className={cn(!isCollapsed && 'space-y-[var(--spacing-1)]')}>
                  {components.map((component) => (
                    <SidebarButton
                      key={component.id}
                      component={component}
                      isActive={activeComponent === component.id}
                      isCollapsed={isCollapsed}
                      onClick={() => onSelectComponent(component.id)}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}
