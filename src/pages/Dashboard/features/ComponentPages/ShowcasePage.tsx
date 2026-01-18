import { useState } from 'react'
import { VStack, HStack } from '@/components/layout/Stack/Stack'
import { Card } from '@/components/layout/Card/Card'
import { Badge } from '@/components/data-display/Badge/Badge'

// Forms
import { Button } from '@/components/forms/Button/Button'
import { Input } from '@/components/forms/Input/Input'
import { Textarea } from '@/components/forms/Textarea/Textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/forms/Select/Select'
import { Checkbox } from '@/components/forms/Checkbox/Checkbox'
import { RadioGroup, Radio } from '@/components/forms/Radio/Radio'
import { Switch } from '@/components/forms/Switch/Switch'
import { Slider } from '@/components/forms/Slider/Slider'
import { FormField } from '@/components/forms/FormField/FormField'

// Feedback
import { Alert } from '@/components/feedback/Alert/Alert'
import { Toast } from '@/components/feedback/Toast/Toast'
import { Progress } from '@/components/feedback/Progress/Progress'
import { Skeleton } from '@/components/feedback/Skeleton/Skeleton'
import { Spinner } from '@/components/feedback/Spinner/Spinner'
import { Modal, ModalTrigger, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalFooter } from '@/components/feedback/Modal/Modal'

// Navigation
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/navigation/Tabs/Tabs'
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from '@/components/navigation/Breadcrumb/Breadcrumb'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/navigation/Pagination/Pagination'
import { NavLink } from '@/components/navigation/NavLink/NavLink'
import { Menu, MenuItem, MenuDivider } from '@/components/navigation/Menu/Menu'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/navigation/DropdownMenu/DropdownMenu'

// Layout
import { Divider } from '@/components/layout/Divider/Divider'
import { Container } from '@/components/layout/Container/Container'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/layout/Accordion/Accordion'

// Data Display
import { Avatar, AvatarFallback } from '@/components/data-display/Avatar/Avatar'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/data-display/Table/Table'
import { Tag } from '@/components/data-display/Tag/Tag'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/data-display/Tooltip/Tooltip'

interface CategorySectionProps {
  id: string
  title: string
  count: number
  children: React.ReactNode
}

function CategorySection({ id, title, count, children }: CategorySectionProps) {
  return (
    <section id={id} className="scroll-mt-[var(--spacing-4)]">
      <div className="flex items-center gap-[var(--gap-sm)] mb-[var(--spacing-4)]">
        <h2 className="text-[var(--text-xl)] font-[var(--font-bold)] text-[var(--color-text-primary)]">
          {title}
        </h2>
        <Badge variant="secondary">{count}</Badge>
      </div>
      <div className="grid gap-[var(--gap-md)] grid-cols-1 md:grid-cols-2 2xl:grid-cols-3">
        {children}
      </div>
    </section>
  )
}

interface ComponentCardProps {
  title: string
  children: React.ReactNode
}

function ComponentCard({ title, children }: ComponentCardProps) {
  return (
    <Card padding="sm" className="overflow-hidden">
      <h3 className="text-[var(--text-sm)] font-[var(--font-semibold)] text-[var(--color-text-primary)] mb-[var(--spacing-3)] pb-[var(--spacing-2)] border-b border-[var(--color-border)]">
        {title}
      </h3>
      <div className="min-h-0">
        {children}
      </div>
    </Card>
  )
}

const CATEGORIES = [
  { id: 'forms', name: 'Forms', count: 10 },
  { id: 'feedback', name: 'Feedback', count: 6 },
  { id: 'navigation', name: 'Navigation', count: 6 },
  { id: 'layout', name: 'Layout', count: 5 },
  { id: 'data-display', name: 'Data Display', count: 5 },
]

export function ShowcasePage() {
  const [checkboxChecked, setCheckboxChecked] = useState(true)
  const [switchChecked, setSwitchChecked] = useState(true)
  const [radioValue, setRadioValue] = useState('option-1')
  const [sliderValue, setSliderValue] = useState([50])
  const [tabValue, setTabValue] = useState('tab1')
  const [paginationPage, setPaginationPage] = useState(2)

  return (
    <TooltipProvider>
      <div className="space-y-[var(--spacing-6)]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[var(--gap-md)]">
          <div>
            <HStack spacing="sm" align="center">
              <h1 className="text-[var(--text-2xl)] font-[var(--font-bold)] text-[var(--color-text-primary)]">
                All Components
              </h1>
              <Badge>32</Badge>
            </HStack>
            <p className="mt-[var(--spacing-1)] text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              All design system components for quick theme verification.
            </p>
          </div>
          {/* Jump Navigation */}
          <HStack spacing="xs" wrap className="text-[var(--text-xs)]">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="px-[var(--spacing-2)] py-[var(--spacing-1)] rounded-[var(--radius-md)] bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                {cat.name}
              </a>
            ))}
          </HStack>
        </div>

        {/* Forms Section */}
        <CategorySection id="forms" title="Forms" count={10}>
          <ComponentCard title="Button">
            <VStack spacing="sm">
              <HStack spacing="xs" wrap>
                <Button variant="primary" size="sm">Primary</Button>
                <Button variant="secondary" size="sm">Secondary</Button>
                <Button variant="outline" size="sm">Outline</Button>
                <Button variant="ghost" size="sm">Ghost</Button>
                <Button variant="destructive" size="sm">Destructive</Button>
              </HStack>
              <HStack spacing="xs" wrap>
                <Button size="sm" disabled>Disabled</Button>
                <Button size="sm" isLoading>Loading</Button>
              </HStack>
            </VStack>
          </ComponentCard>

          <ComponentCard title="Input">
            <VStack spacing="xs">
              <Input placeholder="Default input" size="sm" />
              <Input placeholder="Disabled" disabled size="sm" />
              <Input placeholder="Error" error size="sm" />
            </VStack>
          </ComponentCard>

          <ComponentCard title="Textarea">
            <Textarea placeholder="Enter your message..." rows={2} />
          </ComponentCard>

          <ComponentCard title="Select">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="option-1">Option 1</SelectItem>
                <SelectItem value="option-2">Option 2</SelectItem>
                <SelectItem value="option-3">Option 3</SelectItem>
              </SelectContent>
            </Select>
          </ComponentCard>

          <ComponentCard title="Checkbox">
            <VStack spacing="xs">
              <Checkbox
                label="Checked"
                checked={checkboxChecked}
                onCheckedChange={(checked) => setCheckboxChecked(checked === true)}
              />
              <Checkbox label="Unchecked" checked={false} />
            </VStack>
          </ComponentCard>

          <ComponentCard title="Radio">
            <RadioGroup value={radioValue} onValueChange={setRadioValue}>
              <Radio value="option-1" label="Option 1" />
              <Radio value="option-2" label="Option 2" />
            </RadioGroup>
          </ComponentCard>

          <ComponentCard title="Switch">
            <VStack spacing="xs">
              <Switch
                label="Enabled"
                checked={switchChecked}
                onCheckedChange={setSwitchChecked}
              />
              <Switch label="Disabled" checked={false} />
            </VStack>
          </ComponentCard>

          <ComponentCard title="Slider">
            <VStack spacing="sm">
              <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
              <Slider defaultValue={[25]} max={100} step={1} />
            </VStack>
          </ComponentCard>

          <ComponentCard title="FormField">
            <FormField label="Username" htmlFor="showcase-username" required>
              <Input id="showcase-username" placeholder="Enter username" size="sm" />
            </FormField>
          </ComponentCard>
        </CategorySection>

        {/* Feedback Section */}
        <CategorySection id="feedback" title="Feedback" count={6}>
          <ComponentCard title="Alert">
            <VStack spacing="xs">
              <Alert variant="info">Info alert message</Alert>
              <Alert variant="success">Success alert message</Alert>
              <Alert variant="warning">Warning alert message</Alert>
              <Alert variant="error">Error alert message</Alert>
            </VStack>
          </ComponentCard>

          <ComponentCard title="Toast">
            <VStack spacing="xs">
              <Toast variant="info" title="Info" description="Info notification" />
              <Toast variant="success" title="Success" description="Success notification" />
              <Toast variant="error" title="Error" description="Error notification" />
            </VStack>
          </ComponentCard>

          <ComponentCard title="Progress">
            <VStack spacing="sm">
              <Progress value={25} />
              <Progress value={50} />
              <Progress value={75} />
              <Progress indeterminate />
            </VStack>
          </ComponentCard>

          <ComponentCard title="Skeleton">
            <VStack spacing="xs">
              <Skeleton variant="text" width="100%" height={16} />
              <Skeleton variant="text" width="75%" height={16} />
              <HStack spacing="sm">
                <Skeleton variant="circular" width={32} height={32} />
                <VStack spacing="xs" className="flex-1">
                  <Skeleton variant="text" width="60%" height={14} />
                  <Skeleton variant="text" width="40%" height={12} />
                </VStack>
              </HStack>
            </VStack>
          </ComponentCard>

          <ComponentCard title="Spinner">
            <HStack spacing="md" align="center">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </HStack>
          </ComponentCard>

          <ComponentCard title="Modal">
            <Modal>
              <ModalTrigger asChild>
                <Button size="sm">Open Modal</Button>
              </ModalTrigger>
              <ModalContent>
                <ModalHeader>
                  <ModalTitle>Modal Title</ModalTitle>
                  <ModalDescription>Modal description text.</ModalDescription>
                </ModalHeader>
                <ModalFooter>
                  <Button variant="outline" size="sm">Cancel</Button>
                  <Button size="sm">Confirm</Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </ComponentCard>
        </CategorySection>

        {/* Navigation Section */}
        <CategorySection id="navigation" title="Navigation" count={6}>
          <ComponentCard title="Tabs">
            <Tabs value={tabValue} onValueChange={setTabValue}>
              <TabsList>
                <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">
                <p className="text-[var(--text-xs)] text-[var(--color-text-secondary)] pt-[var(--spacing-2)]">Tab 1 content</p>
              </TabsContent>
              <TabsContent value="tab2">
                <p className="text-[var(--text-xs)] text-[var(--color-text-secondary)] pt-[var(--spacing-2)]">Tab 2 content</p>
              </TabsContent>
              <TabsContent value="tab3">
                <p className="text-[var(--text-xs)] text-[var(--color-text-secondary)] pt-[var(--spacing-2)]">Tab 3 content</p>
              </TabsContent>
            </Tabs>
          </ComponentCard>

          <ComponentCard title="Breadcrumb">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Components</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Showcase</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </ComponentCard>

          <ComponentCard title="Pagination">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious onClick={() => setPaginationPage(Math.max(1, paginationPage - 1))} />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink isActive={paginationPage === 1} onClick={() => setPaginationPage(1)}>1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink isActive={paginationPage === 2} onClick={() => setPaginationPage(2)}>2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext onClick={() => setPaginationPage(paginationPage + 1)} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </ComponentCard>

          <ComponentCard title="NavLink">
            <HStack spacing="sm" wrap>
              <NavLink href="#" isActive>Active</NavLink>
              <NavLink href="#">Inactive</NavLink>
            </HStack>
          </ComponentCard>

          <ComponentCard title="Menu">
            <Menu orientation="horizontal">
              <MenuItem isActive>Dashboard</MenuItem>
              <MenuItem>Settings</MenuItem>
              <MenuDivider />
              <MenuItem disabled>Disabled</MenuItem>
            </Menu>
          </ComponentCard>

          <ComponentCard title="DropdownMenu">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">Open Menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ComponentCard>
        </CategorySection>

        {/* Layout Section */}
        <CategorySection id="layout" title="Layout" count={5}>
          <ComponentCard title="Card">
            <HStack spacing="sm" wrap>
              <div className="flex-1 min-w-[80px]">
                <Card padding="sm"><p className="text-[var(--text-xs)]">Default</p></Card>
              </div>
              <div className="flex-1 min-w-[80px]">
                <Card variant="elevated" padding="sm"><p className="text-[var(--text-xs)]">Elevated</p></Card>
              </div>
              <div className="flex-1 min-w-[80px]">
                <Card variant="outlined" padding="sm"><p className="text-[var(--text-xs)]">Outlined</p></Card>
              </div>
            </HStack>
          </ComponentCard>

          <ComponentCard title="Divider">
            <VStack spacing="sm">
              <p className="text-[var(--text-xs)] text-[var(--color-text-secondary)]">Above</p>
              <Divider />
              <p className="text-[var(--text-xs)] text-[var(--color-text-secondary)]">Below</p>
              <HStack spacing="sm" className="h-[var(--spacing-6)]">
                <span className="text-[var(--text-xs)]">Left</span>
                <Divider orientation="vertical" />
                <span className="text-[var(--text-xs)]">Right</span>
              </HStack>
            </VStack>
          </ComponentCard>

          <ComponentCard title="Container">
            <Container size="sm" className="bg-[var(--color-surface-secondary)] p-[var(--spacing-2)] rounded-[var(--radius-sm)]">
              <p className="text-[var(--text-xs)] text-center">Small Container</p>
            </Container>
          </ComponentCard>

          <ComponentCard title="Stack">
            <VStack spacing="sm">
              <HStack spacing="xs">
                <div className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)] px-[var(--spacing-2)] py-[var(--spacing-1)] rounded-[var(--radius-sm)] text-[var(--text-xs)]">1</div>
                <div className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)] px-[var(--spacing-2)] py-[var(--spacing-1)] rounded-[var(--radius-sm)] text-[var(--text-xs)]">2</div>
                <div className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)] px-[var(--spacing-2)] py-[var(--spacing-1)] rounded-[var(--radius-sm)] text-[var(--text-xs)]">3</div>
              </HStack>
              <VStack spacing="xs">
                <div className="bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] px-[var(--spacing-2)] py-[var(--spacing-1)] rounded-[var(--radius-sm)] text-[var(--text-xs)]">A</div>
                <div className="bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] px-[var(--spacing-2)] py-[var(--spacing-1)] rounded-[var(--radius-sm)] text-[var(--text-xs)]">B</div>
              </VStack>
            </VStack>
          </ComponentCard>

          <ComponentCard title="Accordion">
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>Section 1</AccordionTrigger>
                <AccordionContent>Content for section 1.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Section 2</AccordionTrigger>
                <AccordionContent>Content for section 2.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentCard>
        </CategorySection>

        {/* Data Display Section */}
        <CategorySection id="data-display" title="Data Display" count={5}>
          <ComponentCard title="Badge">
            <HStack spacing="xs" wrap>
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </HStack>
          </ComponentCard>

          <ComponentCard title="Avatar">
            <HStack spacing="sm" align="center">
              <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
              <Avatar size="md"><AvatarFallback>MD</AvatarFallback></Avatar>
              <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
            </HStack>
          </ComponentCard>

          <ComponentCard title="Table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Alice</TableCell>
                  <TableCell><Badge variant="success" className="text-[var(--text-xs)]">Active</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Bob</TableCell>
                  <TableCell><Badge variant="warning" className="text-[var(--text-xs)]">Pending</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ComponentCard>

          <ComponentCard title="Tag">
            <HStack spacing="xs" wrap>
              <Tag variant="default">Default</Tag>
              <Tag variant="primary">Primary</Tag>
              <Tag variant="success">Success</Tag>
              <Tag variant="warning">Warning</Tag>
              <Tag variant="error">Error</Tag>
            </HStack>
          </ComponentCard>

          <ComponentCard title="Tooltip">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Tooltip content</p>
              </TooltipContent>
            </Tooltip>
          </ComponentCard>
        </CategorySection>
      </div>
    </TooltipProvider>
  )
}
