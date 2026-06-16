import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProduct, getProducts } from "@/lib/api";
import { formatPrice, getDiscountPercentage } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ImageGallery } from "@/components/product/image-gallery";
import { AddToCart } from "@/components/product/add-to-cart";
import { ProductGrid } from "@/components/product/product-grid";
import type { ProductDetail, Product } from "@/types";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  try {
    const { id } = await params;
    const product = await getProduct(id);
    return {
      title: product.name,
      description: product.description ?? `Shop ${product.name} at Moteki.`,
      openGraph: {
        images: product.cover_image ? [product.cover_image] : [],
      },
    };
  } catch {
    return { title: "Product" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  let product: ProductDetail | null = null;
  let relatedProducts: Product[] = [];

  try {
    product = await getProduct(id);
  } catch {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-muted-foreground">
          The product you&apos;re looking for doesn&apos;t exist or has been
          removed.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block text-sm font-medium underline"
        >
          Back to products
        </Link>
      </div>
    );
  }

  if (product.category_id) {
    try {
      const res = await getProducts({
        category_uuid: product.category_id,
        per_page: 4,
      });
      relatedProducts = res.data.filter((p) => p.id !== product!.id);
    } catch {
      // ignore
    }
  }

  const discount = product.sale_price
    ? getDiscountPercentage(product.price, product.sale_price)
    : 0;
  const isOutOfStock = product.stock !== null && product.stock <= 0;

  const images = [
    ...(product.cover_image ? [product.cover_image] : []),
    ...(product.images ?? []),
  ];
  const uniqueImages = [...new Set(images)];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/products" className="hover:text-foreground">
          Products
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image Gallery */}
        <ImageGallery images={uniqueImages} name={product.name} />

        {/* Product Info */}
        <div className="flex flex-col">
          {product.category_name && (
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {product.category_name}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mt-4 flex items-center gap-3">
            {product.sale_price ? (
              <>
                <span className="text-2xl font-bold">
                  {formatPrice(product.sale_price)}
                </span>
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </span>
                {discount > 0 && (
                  <Badge variant="destructive">-{discount}%</Badge>
                )}
              </>
            ) : (
              <span className="text-2xl font-bold">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="mt-3">
            {isOutOfStock ? (
              <Badge variant="secondary">Out of Stock</Badge>
            ) : product.stock !== null ? (
              <p className="text-sm text-muted-foreground">
                {product.stock} in stock
              </p>
            ) : null}
          </div>

          {product.sku && (
            <p className="mt-2 text-xs text-muted-foreground">
              SKU: {product.sku}
            </p>
          )}

          <Separator className="my-6" />

          {/* Description */}
          {product.description && (
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <p>{product.description}</p>
            </div>
          )}

          <Separator className="my-6" />

          {/* Add to Cart */}
          <AddToCart product={product} disabled={isOutOfStock} />

          {/* FAQs */}
          {product.faqs && product.faqs.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold">
                Frequently Asked Questions
              </h3>
              <div className="mt-4 space-y-4">
                {product.faqs.map((faq, idx) => (
                  <div key={idx}>
                    <h4 className="text-sm font-medium">{faq.question}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight">
            You May Also Like
          </h2>
          <div className="mt-8">
            <ProductGrid products={relatedProducts.slice(0, 4)} />
          </div>
        </section>
      )}
    </div>
  );
}
