"use client";

import { useMemo, useState } from "react";
import { FaHeart, FaRegHeart, FaShoppingBag } from "react-icons/fa";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { PriceTag } from "@/components/shared/PriceTag";
import { ColorSwatch } from "@/components/shared/ColorSwatch";
import { SizeSelector } from "@/components/shared/SizeSelector";
import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { RatingStars } from "@/components/shared/RatingStars";
import { ProductImageGallery } from "@/components/storefront/ProductImageGallery";
import { ProductGrid } from "@/components/storefront/ProductGrid";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import { CATEGORY_LABELS } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import { isPerfume } from "@/types/product";
import type { Product } from "@/types/product";

export interface ProductDetailsClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailsClient({
  product,
  relatedProducts,
}: ProductDetailsClientProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { toast } = useToast();

  const perfume = isPerfume(product);

  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    perfume ? product.sizes[0]?.label : undefined,
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    undefined,
  );

  const wishlisted = isWishlisted(product.id);

  const displayPrice = useMemo(() => {
    if (perfume) {
      return (
        product.sizes.find((s) => s.label === selectedSize)?.price ??
        product.price
      );
    }
    return product.price;
  }, [perfume, product, selectedSize]);

  const canAddToCart =
    perfume || (selectedSize !== undefined && selectedColor !== undefined);

  const handleAddToCart = () => {
    setIsAdding(true);
    window.setTimeout(() => {
      if (perfume) {
        const size =
          product.sizes.find((s) => s.label === selectedSize) ??
          product.sizes[0];
        addItem({
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          price: size.price,
          quantity,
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
          quantity,
          category: product.category,
          selectedSize,
          selectedColor,
        });
      }
      setIsAdding(false);
      toast({ type: "success", title: "Added to cart", message: product.name });
    }, 400);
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
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: ROUTES.HOME },
          {
            label: CATEGORY_LABELS[product.category],
            href: ROUTES.CATEGORY(product.category),
          },
          { label: product.name },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <ProductImageGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
            {product.rating !== undefined && (
              <RatingStars value={product.rating} readonly showValue />
            )}
            <PriceTag
              price={displayPrice}
              compareAtPrice={product.compareAtPrice}
            />
          </div>

          <div className="flex flex-col gap-4 border-t border-border pt-5">
            {perfume ? (
              <SizeSelector
                sizes={product.sizes.map((s) => s.label)}
                selected={selectedSize}
                onSelect={setSelectedSize}
                label="Size"
              />
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Color: {selectedColor ?? "Select a color"}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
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
                {!canAddToCart && (
                  <p className="text-sm text-warning">
                    Please select a size and color to add to the cart.
                  </p>
                )}
              </>
            )}

            <div className="flex items-center gap-3">
              <QuantityStepper value={quantity} onChange={setQuantity} max={99} />
            </div>

            <div className="flex items-center gap-3">
              <Button
                className="flex-1"
                size="lg"
                onClick={handleAddToCart}
                disabled={!canAddToCart || isAdding}
                isLoading={isAdding}
              >
                <FaShoppingBag aria-hidden="true" className="size-4" />
                Add to Cart
              </Button>
              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={wishlisted}
                className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted"
              >
                {wishlisted ? (
                  <FaHeart aria-hidden="true" className="text-accent" />
                ) : (
                  <FaRegHeart aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {product.longDescription && (
            <div className="border-t border-border pt-5">
              <h2 className="mb-2 text-base font-semibold text-foreground">
                Description
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.longDescription}
              </p>
            </div>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="flex flex-col gap-5 border-t border-border pt-8">
          <h2 className="text-2xl font-bold text-foreground">
            You might also like
          </h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}