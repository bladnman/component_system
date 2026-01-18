import { useState } from 'react'
import { Modal, ModalTrigger, ModalContent, ModalHeader, ModalFooter, ModalTitle, ModalDescription } from '@/components/feedback/Modal/Modal'
import { Button } from '@/components/forms/Button/Button'
import { PreviewCard } from '../ComponentShowcase/features/PreviewCard/PreviewCard'
import { CodeSnippet } from '../ComponentShowcase/features/CodeSnippet/CodeSnippet'
import { VStack } from '@/components/layout/Stack/Stack'

export function ModalPage() {
  const [open, setOpen] = useState(false)

  return (
    <VStack spacing="lg">
      <PreviewCard title="Basic Modal">
        <Modal open={open} onOpenChange={setOpen}>
          <ModalTrigger asChild>
            <Button>Open Modal</Button>
          </ModalTrigger>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Modal Title</ModalTitle>
              <ModalDescription>
                This is a description of the modal content.
              </ModalDescription>
            </ModalHeader>
            <div className="py-4">
              <p>Modal body content goes here.</p>
            </div>
            <ModalFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={() => setOpen(false)}>Confirm</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </PreviewCard>

      <CodeSnippet
        code={`<Modal open={open} onOpenChange={setOpen}>
  <ModalTrigger asChild>
    <Button>Open Modal</Button>
  </ModalTrigger>
  <ModalContent>
    <ModalHeader>
      <ModalTitle>Modal Title</ModalTitle>
      <ModalDescription>
        This is a description of the modal content.
      </ModalDescription>
    </ModalHeader>
    <div className="py-4">
      <p>Modal body content goes here.</p>
    </div>
    <ModalFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={() => setOpen(false)}>Confirm</Button>
    </ModalFooter>
  </ModalContent>
</Modal>`}
      />

      <PreviewCard title="Modal Sizes">
        <Modal>
          <ModalTrigger asChild>
            <Button variant="outline">Small</Button>
          </ModalTrigger>
          <ModalContent size="sm">
            <ModalHeader>
              <ModalTitle>Small Modal</ModalTitle>
            </ModalHeader>
            <p>This is a small modal.</p>
          </ModalContent>
        </Modal>
        <Modal>
          <ModalTrigger asChild>
            <Button variant="outline">Large</Button>
          </ModalTrigger>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle>Large Modal</ModalTitle>
            </ModalHeader>
            <p>This is a large modal with more space for content.</p>
          </ModalContent>
        </Modal>
      </PreviewCard>

      <CodeSnippet
        code={`<ModalContent size="sm">...</ModalContent>
<ModalContent size="md">...</ModalContent>
<ModalContent size="lg">...</ModalContent>`}
      />
    </VStack>
  )
}
