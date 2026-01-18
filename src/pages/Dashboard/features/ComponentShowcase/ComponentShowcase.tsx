import type { ComponentId, ComponentInfo } from '../../useDashboard'
import { OverviewPage } from '../ComponentPages/OverviewPage'
import { ButtonPage } from '../ComponentPages/ButtonPage'
import { InputPage } from '../ComponentPages/InputPage'
import { TextareaPage } from '../ComponentPages/TextareaPage'
import { SelectPage } from '../ComponentPages/SelectPage'
import { CheckboxPage } from '../ComponentPages/CheckboxPage'
import { RadioPage } from '../ComponentPages/RadioPage'
import { SwitchPage } from '../ComponentPages/SwitchPage'
import { SliderPage } from '../ComponentPages/SliderPage'
import { FormFieldPage } from '../ComponentPages/FormFieldPage'
import { AlertPage } from '../ComponentPages/AlertPage'
import { ToastPage } from '../ComponentPages/ToastPage'
import { ProgressPage } from '../ComponentPages/ProgressPage'
import { SkeletonPage } from '../ComponentPages/SkeletonPage'
import { SpinnerPage } from '../ComponentPages/SpinnerPage'
import { ModalPage } from '../ComponentPages/ModalPage'
import { TabsPage } from '../ComponentPages/TabsPage'
import { BreadcrumbPage } from '../ComponentPages/BreadcrumbPage'
import { PaginationPage } from '../ComponentPages/PaginationPage'
import { NavLinkPage } from '../ComponentPages/NavLinkPage'
import { MenuPage } from '../ComponentPages/MenuPage'
import { DropdownMenuPage } from '../ComponentPages/DropdownMenuPage'
import { CardPage } from '../ComponentPages/CardPage'
import { DividerPage } from '../ComponentPages/DividerPage'
import { ContainerPage } from '../ComponentPages/ContainerPage'
import { StackPage } from '../ComponentPages/StackPage'
import { AccordionPage } from '../ComponentPages/AccordionPage'
import { BadgePage } from '../ComponentPages/BadgePage'
import { AvatarPage } from '../ComponentPages/AvatarPage'
import { TablePage } from '../ComponentPages/TablePage'
import { TagPage } from '../ComponentPages/TagPage'
import { TooltipPage } from '../ComponentPages/TooltipPage'
import { ShowcasePage } from '../ComponentPages/ShowcasePage'

interface ComponentShowcaseProps {
  activeComponent: ComponentId
  componentInfo?: ComponentInfo
}

const componentPages: Record<ComponentId, React.ComponentType> = {
  overview: OverviewPage,
  showcase: ShowcasePage,
  button: ButtonPage,
  input: InputPage,
  textarea: TextareaPage,
  select: SelectPage,
  checkbox: CheckboxPage,
  radio: RadioPage,
  switch: SwitchPage,
  slider: SliderPage,
  'form-field': FormFieldPage,
  alert: AlertPage,
  toast: ToastPage,
  progress: ProgressPage,
  skeleton: SkeletonPage,
  spinner: SpinnerPage,
  modal: ModalPage,
  tabs: TabsPage,
  breadcrumb: BreadcrumbPage,
  pagination: PaginationPage,
  'nav-link': NavLinkPage,
  menu: MenuPage,
  'dropdown-menu': DropdownMenuPage,
  card: CardPage,
  divider: DividerPage,
  container: ContainerPage,
  stack: StackPage,
  accordion: AccordionPage,
  badge: BadgePage,
  avatar: AvatarPage,
  table: TablePage,
  tag: TagPage,
  tooltip: TooltipPage,
}

export function ComponentShowcase({ activeComponent, componentInfo }: ComponentShowcaseProps) {
  const PageComponent = componentPages[activeComponent]
  const isShowcase = activeComponent === 'showcase'

  return (
    <main className="flex-1 overflow-y-auto p-[var(--spacing-6)]">
      <div className={isShowcase ? '' : 'mx-auto max-w-4xl'}>
        {componentInfo && activeComponent !== 'overview' && activeComponent !== 'showcase' && (
          <div className="mb-[var(--spacing-8)]">
            <h2 className="text-[var(--text-3xl)] font-[var(--font-bold)] text-[var(--color-text-primary)]">
              {componentInfo.name}
            </h2>
            <p className="mt-[var(--spacing-2)] text-[var(--text-lg)] text-[var(--color-text-secondary)]">
              {componentInfo.description}
            </p>
          </div>
        )}
        {PageComponent && <PageComponent />}
      </div>
    </main>
  )
}
