"use client";

import { useState } from "react";
import { Group, Section } from "@/components/testing/Section";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { AnnouncementBarForm } from "@/components/admin/AnnouncementBarForm";
import { HeroSlideForm } from "@/components/admin/HeroSlideForm";
import { ProductForm } from "@/components/admin/ProductForm";
import { OrdersTable } from "@/components/admin/OrdersTable";
import { useToast } from "@/components/ui/Toast";
import {
  mockAnnouncementMessages,
  mockHeroSlides,
  mockOrders,
} from "@/data/mock";
import type { Order } from "@/types/order";
import type { OrderStatus } from "@/constants/orderStatus";

function OrdersTableDemo() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o)),
    );
    toast({ type: "success", title: "Status updated", message: `${orderId} → ${status}` });
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    window.setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <OrdersTable
        orders={orders}
        onStatusChange={handleStatusChange}
        onView={(id) => toast({ type: "info", title: "View order", message: id })}
      />
      <OrdersTable
        orders={[]}
        isLoading={loading}
        error={error}
        onRetry={handleRetry}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}

export function AdminSection() {
  const { toast } = useToast();

  return (
    <Section title="Admin">
      <Group title="AdminTopBar" column>
        <AdminTopBar
          title="Dashboard"
          subtitle="Overview of store performance"
          adminName="Admin"
          onLogout={() => toast({ type: "info", title: "Log out", message: "Signed out (demo)" })}
        />
      </Group>

      <Group title="AdminSidebar" column>
        <AdminSidebar active="/admin/products" />
      </Group>

      <Group title="Admin shell (TopBar + Sidebar)" description="The layout admin pages will use" column>
        <div className="w-full rounded-xl border border-border bg-muted/40">
          <AdminTopBar title="Products" subtitle="Manage store products" />
          <div className="grid lg:grid-cols-[220px_1fr]">
            <AdminSidebar active="/admin/products" />
            <div className="p-5 text-sm text-muted-foreground">
              Page content goes here.
            </div>
          </div>
        </div>
      </Group>

      <Group title="AnnouncementBarForm" description="FieldArray for rotating messages" column>
        <div className="w-full max-w-2xl">
          <AnnouncementBarForm
            initialMessages={mockAnnouncementMessages}
            onSubmit={async (values) => {
              await new Promise((resolve) => window.setTimeout(resolve, 700));
              toast({
                type: "success",
                title: "Bar saved",
                message: `${values.messages.length} messages`,
              });
            }}
          />
        </div>
      </Group>

      <Group title="HeroSlideForm" description="FieldArray for hero slides" column>
        <div className="w-full max-w-2xl">
          <HeroSlideForm
            initialSlides={mockHeroSlides}
            onSubmit={async (values) => {
              await new Promise((resolve) => window.setTimeout(resolve, 700));
              toast({
                type: "success",
                title: "Slides saved",
                message: `${values.slides.length} slides`,
              });
            }}
          />
        </div>
      </Group>

      <Group title="ProductForm" description="Changes with the selected category — perfume (sizes) or clothing (sizes and colors)" column>
        <div className="w-full max-w-3xl">
          <ProductForm
            initialValues={{
              name: "Royal Oud",
              price: "1200",
              compareAtPrice: "1500",
              description: "Luxurious oud with warm, deep woody notes.",
            }}
            onSubmit={async (values) => {
              await new Promise((resolve) => window.setTimeout(resolve, 700));
              toast({ type: "success", title: "Product saved", message: values.name });
            }}
          />
        </div>
        <div className="w-full max-w-3xl">
          <ProductForm
            initialValues={{
              name: "Oversized Cotton Tee",
              price: "450",
              category: "clothing",
              description: "Egyptian cotton with a comfortable fit.",
              clothingSizes: ["S", "M", "L"],
              clothingColors: [
                { name: "White", hex: "#F5F5F0", sku: "CLOTH-1-W" },
                { name: "Black", hex: "#171717", sku: "CLOTH-1-B" },
              ],
            }}
            onSubmit={async (values) => {
              await new Promise((resolve) => window.setTimeout(resolve, 700));
              toast({ type: "success", title: "Product saved", message: values.name });
            }}
          />
        </div>
      </Group>

      <Group title="OrdersTable" description="Table on large screens, cards on mobile + loading/error states" column>
        <OrdersTableDemo />
      </Group>
    </Section>
  );
}