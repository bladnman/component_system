import { useDashboard } from './useDashboard'
import { Header } from './features/Header/Header'
import { Sidebar } from './features/Sidebar/Sidebar'
import { ComponentShowcase } from './features/ComponentShowcase/ComponentShowcase'
import { TooltipProvider } from '@/components/data-display/Tooltip/Tooltip'

export function Dashboard() {
  const {
    activeComponent,
    setActiveComponent,
    activeComponentInfo,
    componentsByCategory,
    sidebarOpen,
    toggleSidebar,
    sidebarCollapsed,
    toggleSidebarCollapsed,
  } = useDashboard()

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[var(--color-background)]">
        <Header
          onToggleSidebar={toggleSidebar}
          onToggleSidebarCollapsed={toggleSidebarCollapsed}
          sidebarCollapsed={sidebarCollapsed}
        />
        <div className="flex">
          <Sidebar
            isOpen={sidebarOpen}
            isCollapsed={sidebarCollapsed}
            activeComponent={activeComponent}
            componentsByCategory={componentsByCategory}
            onSelectComponent={setActiveComponent}
          />
          <ComponentShowcase
            activeComponent={activeComponent}
            componentInfo={activeComponentInfo}
          />
        </div>
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/50 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </div>
    </TooltipProvider>
  )
}
