"use client";

import { FaEye, FaListAlt } from "react-icons/fa";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import { OrdersTableMobile, orderStatusVariant } from "@/components/admin/OrdersTableMobile";
import {
  ORDER_STATUS,
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from "@/constants/orderStatus";
import { formatPrice } from "@/lib/utils/formatPrice";
import type { Order } from "@/types/order";

export interface OrdersTableProps {
  orders: Order[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
  onView?: (orderId: string) => void;
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function OrdersTableSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading orders">
      {Array.from({ length: 4 }, (_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  );
}

export function OrdersTable({
  orders,
  isLoading = false,
  error,
  onRetry,
  onStatusChange,
  onView,
}: OrdersTableProps) {
  if (isLoading) return <OrdersTableSkeleton />;

  if (error) {
    return (
      <Alert variant="error" title="Failed to load orders">
        <p>{error}</p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="mt-2">
            Try again
          </Button>
        )}
      </Alert>
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={<FaListAlt aria-hidden="true" className="size-7" />}
        title="No orders yet"
        description="Orders will appear here once they arrive."
      />
    );
  }

  return (
    <>
      {/* Mobile — cards */}
      <OrdersTableMobile
        orders={orders}
        onStatusChange={onStatusChange}
        onView={onView}
      />

      {/* Larger screens — table */}
      <div className="hidden overflow-hidden rounded-xl border border-border bg-surface lg:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted text-start text-xs text-muted-foreground">
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                Order ID
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                Customer
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                Date
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                Total
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                Status
              </th>
              <th scope="col" className="px-4 py-3 text-end font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border last:border-b-0 hover:bg-muted/50"
              >
                <td className="px-4 py-3 font-bold" dir="ltr">
                  {order.id}
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium">{order.customer.fullName}</p>
                  <p className="text-xs text-muted-foreground" dir="ltr">
                    {order.customer.phone}
                  </p>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-4 py-3 font-bold">{formatPrice(order.total)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Badge variant={orderStatusVariant[order.status]}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </Badge>
                    <Select
                      aria-label={`Change status of order ${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        onStatusChange(order.id, e.target.value as OrderStatus)
                      }
                      className="w-36"
                    >
                      {Object.values(ORDER_STATUS).map((status) => (
                        <option key={status} value={status}>
                          {ORDER_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </Select>
                  </div>
                </td>
                <td className="px-4 py-3 text-end">
                  {onView && (
                    <button
                      type="button"
                      onClick={() => onView(order.id)}
                      aria-label={`View details of order ${order.id}`}
                      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <FaEye aria-hidden="true" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}