"use client";

import { useState } from "react";
import { FaPlus, FaSearch } from "react-icons/fa";
import { Group, Section } from "@/components/testing/Section";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Alert } from "@/components/ui/Alert";
import { Modal } from "@/components/ui/Modal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Tabs } from "@/components/ui/Tabs";
import { Pagination } from "@/components/ui/Pagination";
import { Tooltip } from "@/components/ui/Tooltip";
import { useToast } from "@/components/ui/Toast";

function ToastDemo() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => toast({ type: "success", title: "Operation completed", message: "Added to cart." })}>
        Success toast
      </Button>
      <Button variant="danger" onClick={() => toast({ type: "error", title: "Something went wrong", message: "Failed to save changes." })}>
        Error toast
      </Button>
      <Button variant="secondary" onClick={() => toast({ type: "warning", title: "Heads up", message: "Compare-at price is higher than the price." })}>
        Warning toast
      </Button>
      <Button variant="outline" onClick={() => toast({ type: "info", title: "Info", message: "This feature is coming soon." })}>
        Info toast
      </Button>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Modal Title"
        description="A short description of the content"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </div>
        }
      >
        <p className="text-sm text-muted-foreground">
          Modal content goes here. The modal is responsive: full screen on
          mobile and centered on larger screens.
        </p>
      </Modal>
    </>
  );
}

function ConfirmDemo() {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Open Confirm Dialog
      </Button>
      <ConfirmDialog
        open={open}
        title="Delete product?"
        description="This action cannot be undone."
        confirmLabel="Delete permanently"
        isSubmitting={isSubmitting}
        onConfirm={() => {
          setIsSubmitting(true);
          window.setTimeout(() => {
            setIsSubmitting(false);
            setOpen(false);
            toast({ type: "success", title: "Product deleted" });
          }, 900);
        }}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(1);
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <Pagination page={page} pageCount={12} onChange={setPage} />
      <p className="text-sm text-muted-foreground">Current page: {page}</p>
    </div>
  );
}

export function UIPrimitivesSection() {
  return (
    <Section title="UI Primitives">
      <Group title="Button" description="5 variants × 3 sizes + loading and disabled states">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button isLoading>Saving…</Button>
          <Button disabled>Disabled</Button>
          <Button fullWidth>Full Width</Button>
        </div>
      </Group>

      <Group title="Input" column>
        <Input label="Name" placeholder="Type your name" hint="Will appear on the shipping address" />
        <Input label="Mobile Number" placeholder="01xxxxxxxxx" error="Invalid mobile number" />
        <Input label="Name (disabled)" placeholder="..." disabled defaultValue="Ahmed" />
      </Group>

      <Group title="Textarea" column>
        <Textarea label="Full Address" placeholder="Write the full address" />
        <Textarea label="Notes" placeholder="Any notes" error="Notes are required" />
      </Group>

      <Group title="Select" column>
        <Select label="Governorate" placeholder="Choose governorate">
          <option value="cairo">Cairo</option>
          <option value="giza">Giza</option>
          <option value="alex">Alexandria</option>
        </Select>
      </Group>

      <Group title="Badge">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="accent">25% off</Badge>
        <Badge variant="success">New</Badge>
        <Badge variant="warning">Best Seller</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="danger">Cancelled</Badge>
        <Badge variant="outline">Outline</Badge>
      </Group>

      <Group title="Spinner & Skeleton">
        <div className="flex items-center gap-4">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </div>
        <div className="flex w-full flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="aspect-[3/4] w-32 rounded-lg" />
        </div>
      </Group>

      <Group title="EmptyState">
        <EmptyState
          title="Your cart is empty"
          description="You haven't added any products yet — start shopping now."
          action={<Button variant="outline">Continue shopping</Button>}
        />
        <EmptyState
          icon={<FaSearch aria-hidden="true" className="size-7" />}
          title="No results found"
          description="Try changing the filters."
        />
      </Group>

      <Group title="Alert" column>
        <Alert variant="success" title="Saved successfully">The product was saved to the list.</Alert>
        <Alert variant="error" title="Connection error">Something went wrong while loading the data.</Alert>
        <Alert variant="warning" title="Heads up">Compare-at price must be lower than the price.</Alert>
        <Alert variant="info" title="Info">Cash on delivery is available.</Alert>
        <Alert variant="error" title="Error">
          Failed to load products.
          <Button variant="outline" size="sm" className="mt-2">Try again</Button>
        </Alert>
      </Group>

      <Group title="Toast">
        <ToastDemo />
      </Group>

      <Group title="Modal & ConfirmDialog">
        <ModalDemo />
        <ConfirmDemo />
      </Group>

      <Group title="Tabs">
        <Tabs
          items={[
            { value: "perfumes", label: "Perfumes" },
            { value: "clothing", label: "Clothing" },
            { value: "offers", label: "Offers" },
          ]}
          defaultValue="perfumes"
        >
          {(active) => (
            <p className="text-sm text-muted-foreground">
              Active tab content: {active}
            </p>
          )}
        </Tabs>
      </Group>

      <Group title="Pagination">
        <PaginationDemo />
      </Group>

      <Group title="Tooltip">
        <div className="flex items-center gap-6 py-4">
          <Tooltip content="Top">
            <Button variant="outline" size="sm">Top</Button>
          </Tooltip>
          <Tooltip content="Bottom" side="bottom">
            <Button variant="outline" size="sm">Bottom</Button>
          </Tooltip>
          <Tooltip content="Start" side="start">
            <Button variant="outline" size="sm">Start</Button>
          </Tooltip>
          <Tooltip content="End" side="end">
            <Button variant="outline" size="sm">End</Button>
          </Tooltip>
        </div>
      </Group>

      <Group title="Spinner as icon" description="Example button with a loading state">
        <Button variant="primary" isLoading>
          <FaPlus aria-hidden="true" className="size-4" />
          Add to cart
        </Button>
      </Group>
    </Section>
  );
}