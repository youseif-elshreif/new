"use client";

import { useState } from "react";
import { Group, Section } from "@/components/testing/Section";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CartSummary } from "@/components/cart/CartSummary";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
  mockCartItems,
} from "@/data/mock";
import type { CartItem } from "@/types/cart";

function CartDrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Cart Drawer</Button>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function ItemRowDemo() {
  const { toast } = useToast();
  const [perfume, setPerfume] = useState<CartItem>(mockCartItems[0]);
  const [clothing, setClothing] = useState<CartItem>(mockCartItems[1]);

  return (
    <div className="w-full">
      <ul>
        <CartItemRow
          item={perfume}
          onUpdateQuantity={(qty) => setPerfume({ ...perfume, quantity: qty })}
          onRemove={() => toast({ type: "info", title: "Demo remove", message: "The item would be removed." })}
        />
        <CartItemRow
          item={clothing}
          onUpdateQuantity={(qty) => setClothing({ ...clothing, quantity: qty })}
          onRemove={() => toast({ type: "info", title: "Demo remove", message: "The item would be removed." })}
        />
      </ul>
    </div>
  );
}

export function CartSection() {
  return (
    <Section title="Cart">
      <Group title="CartDrawer" description="Side drawer on larger screens and a bottom sheet on mobile" column>
        <CartDrawerDemo />
      </Group>

      <Group title="CartItemRow" column>
        <ItemRowDemo />
      </Group>

      <Group title="CartSummary">
        <div className="w-full max-w-sm">
          <CartSummary
            subtotal={2100}
            shippingFee={SHIPPING_FEE}
            freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
          />
        </div>
        <div className="w-full max-w-sm">
          <CartSummary
            subtotal={1050}
            shippingFee={SHIPPING_FEE}
            freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
            checkoutLabel="Checkout"
          />
        </div>
      </Group>
    </Section>
  );
}