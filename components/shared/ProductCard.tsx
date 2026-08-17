"use client";

import { memo, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaHeart, FaRegHeart, FaShoppingBag } from "react-icons/fa";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ColorSwatch } from "@/components/shared/ColorSwatch";
import { SizeSelector } from "@/components/shared/SizeSelector";
import { PriceTag } from "@/components/shared/PriceTag";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { isPerfume } from "@/types/product";
import type { Product } from "@/types/product";

export interface ProductCardProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

function ProductCardBase({ product, className }: ProductCardProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { toast } = useToast();

  const [selectedSize, setSelectedSize] = useState(
    isPerfume(product) ? product.sizes[0]?.label : product.sizes[0],
  );
  const [selectedColor, setSelectedColor] = useState(
    isPerfume(product) ? undefined : product.colors[0]?.name,
  );

  const wishlisted = isWishlisted(product.id);

  const displayPrice = useMemo(() => {
    if (isPerfume(product)) {
      return (
        product.sizes.find((s) => s.label === selectedSize)?.price ??
        product.price
      );
    }
    return product.price;
  }, [product, selectedSize]);

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : undefined;

  const handleAddToCart = () => {
    if (isPerfume(product)) {
      const size = product.sizes.find((s) => s.label === selectedSize) ?? product.sizes[0];
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price: size.price,
        category: product.category,
        selectedSize: size.label,
      });
    } else {
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price: product.price,
        category: product.category,
        selectedSize,
        selectedColor,
      });
    }
    toast({ type: "success", title: "Added to cart", message: product.name });
  };

  const handleToggleWishlist = () => {
    toggleItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
    toast({
      type: wishlisted ? "info" : "success",
      title: wishlisted ? "Removed from wishlist" : "Added to wishlist",
    });
  };

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-shadow duration-300 hover:shadow-soft ${className ?? ""}`}
    >
      <Link
        href={ROUTES.PRODUCT(product.category, product.slug)}
        className="relative block aspect-[3/4] overflow-hidden bg-muted"
        aria-label={product.name}
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute start-3 top-3 flex flex-col items-start gap-1.5">
          {product.isNew && <Badge variant="success">New</Badge>}
          {product.isBestSeller && <Badge variant="warning">Best Seller</Badge>}
          {discountPercent !== undefined && (
            <Badge variant="accent">{discountPercent}% off</Badge>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleToggleWishlist();
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="absolute end-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-surface/90 text-foreground shadow-soft backdrop-blur transition-colors hover:text-accent"
        >
          {wishlisted ? (
            <FaHeart aria-hidden="true" className="text-accent" />
          ) : (
            <FaRegHeart aria-hidden="true" />
          )}
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <Link
            href={ROUTES.PRODUCT(product.category, product.slug)}
            className="line-clamp-1 text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            {product.name}
          </Link>
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {product.shortDescription}
          </p>
          <PriceTag price={displayPrice} compareAtPrice={product.compareAtPrice} size="sm" />
        </div>

        {isPerfume(product) ? (
          <SizeSelector
            sizes={product.sizes.map((s) => s.label)}
            selected={selectedSize}
            onSelect={setSelectedSize}
            label="Size"
          />
        ) : (
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                Color: {selectedColor}
              </span>
              <div className="flex items-center gap-1.5">
                {product.colors.map((color) => (
                  <ColorSwatch
                    key={color.name}
                    name={color.name}
                    hex={color.hex}
                    selected={selectedColor === color.name}
                    onSelect={setSelectedColor}
                  />
                ))}
              </div>
            </div>
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={setSelectedSize}
              label="Size"
            />
          </div>
        )}

        <Button
          fullWidth
          className="mt-auto"
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
        >
          <FaShoppingBag aria-hidden="true" className="size-4" />
          Add to Cart
        </Button>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardBase);