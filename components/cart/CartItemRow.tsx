"use client";

import Image from "next/image";
import Link from "next/link";
import { FaTrashAlt } from "react-icons/fa";
import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { PriceTag } from "@/components/shared/PriceTag";
import { Tooltip } from "@/components/ui/Tooltip";
import { formatPrice } from "@/lib/utils/formatPrice";
import { ROUTES } from "@/constants/routes";
import type { CartItem } from "@/types/cart";

export interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  const variantLabel = [item.selectedSize, item.selectedColor]
    .filter(Boolean)
    .join(" • ");

  const productHref = item.category
    ? ROUTES.PRODUCT(item.category, item.slug)
    : ROUTES.PRODUCTS;

  return (
    <li className="flex gap-3 border-b border-border py-4 sm:gap-4">
      <Link
        href={productHref}
        aria-label={item.name}
        className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-24"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={productHref}
              className="truncate text-sm font-semibold text-foreground transition-colors hover:text-accent"
            >
              {item.name}
            </Link>
            {variantLabel && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {variantLabel}
              </p>
            )}
          </div>
          <Tooltip content="Remove product">
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${item.name} from cart`}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
            >
              <FaTrashAlt aria-hidden="true" className="size-4" />
            </button>
          </Tooltip>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <QuantityStepper
            value={item.quantity}
            onChange={onUpdateQuantity}
            max={99}
          />
          <div className="flex flex-col items-end gap-0.5">
            <PriceTag price={item.price * item.quantity} size="sm" />
            <p className="text-xs text-muted-foreground">
              {formatPrice(item.price)} each
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}