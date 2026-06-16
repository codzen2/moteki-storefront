"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, getDiscountPercentage } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const discount = product.sale_price
    ? getDiscountPercentage(product.price, product.sale_price)
    : 0;

  return (
    <div className="group relative flex flex-col">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
          {product.cover_image ? (
            <Image
              src={product.cover_image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ShoppingBag className="h-12 w-12" />
            </div>
          )}
          {discount > 0 && (
            <Badge className="absolute left-3 top-3" variant="destructive">
              -{discount}%
            </Badge>
          )}
          {product.stock !== null && product.stock <= 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/60">
              <Badge variant="secondary" className="text-sm">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        {product.category_name && (
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.category_name}
          </p>
        )}
        <Link href={`/products/${product.id}`}>
          <h3 className="mt-1 text-sm font-medium leading-tight hover:underline">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-2">
          {product.sale_price ? (
            <>
              <span className="text-sm font-semibold">
                {formatPrice(product.sale_price)}
              </span>
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            addItem(product);
          }}
          disabled={product.stock !== null && product.stock <= 0}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
