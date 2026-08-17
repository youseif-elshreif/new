"use client";

import { FaEye, FaListAlt } from "react-icons/fa";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import {
  ORDER_STATUS,
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from "@/constants/orderStatus";
import { formatPrice } from "@/lib/utils/formatPrice";
import type { Order } from "@/types/order";

export const orderStatusVariant: Record<OrderStatus, BadgeVariant> = {
  [ORDER_STATUS.NEW]: "info",
  [ORDER_STATUS.PROCESSING]: "warning",
  [ORDER_STATUS.SHIPPED]: "accent",
  [ORDER_STATUS.DELIVERED]: "success",
  [ORDER_STATUS.CANCELLED]: "danger",
};

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export interface OrdersTableMobileProps {
  orders: Order[];
  onStatusChange: (orderId: string, status: OrderStatus) => void;
  onView?: (orderId: string) => void;
}

export function OrdersTableMobile({
  orders,
  onStatusChange,
  onView,
}: OrdersTableMobileProps) {
  return (
    <div className="flex flex-col gap-3 lg:hidden">
      {orders.map((order) => (
        <article
          key={order.id}
          className="rounded-xl border border-border bg-surface p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
                <FaListAlt aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-sm font-bold" dir="ltr">
                  {order.id}
                </p>
                <p className="text-xs text-muted-foreground">
                  {order.customer.fullName}
                </p>
              </div>
            </div>
            <Badge variant={orderStatusVariant[order.status]}>
              {ORDER_STATUS_LABELS[order.status]}
            </Badge>
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Date</dt>
              <dd className="font-medium">{formatDate(order.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Total</dt>
              <dd className="font-bold">{formatPrice(order.total)}</dd>
            </div>
          </dl>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1">
              <Select
                aria-label={`Change status of order ${order.id}`}
                value={order.status}
                onChange={(e) =>
                  onStatusChange(order.id, e.target.value as OrderStatus)
                }
              >
                {Object.values(ORDER_STATUS).map((status) => (
                  <option key={status} value={status}>
                    {ORDER_STATUS_LABELS[status]}
                  </option>
                ))}
              </Select>
            </div>
            {onView && (
              <button
                type="button"
                onClick={() => onView(order.id)}
                aria-label={`View details of order ${order.id}`}
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <FaEye aria-hidden="true" />
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}