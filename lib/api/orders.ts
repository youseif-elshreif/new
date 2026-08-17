import { ORDER_STATUS } from "@/constants/orderStatus";
import type { CustomerInfo, Order, OrderItem } from "@/types/order";

export interface CreateOrderInput {
  customer: CustomerInfo;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * TODO: Replace with a real POST /orders call through apiClient once the
 * endpoint contract is confirmed. Returns a mock order for now.
 */
export async function createOrder(input: CreateOrderInput): Promise<Order> {
  await delay(700);
  const id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id,
    customer: input.customer,
    items: input.items,
    subtotal: input.subtotal,
    shipping: input.shipping,
    total: input.total,
    status: ORDER_STATUS.NEW,
    createdAt: new Date().toISOString(),
  };
}