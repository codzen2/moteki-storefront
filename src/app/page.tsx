import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProducts, getCategories } from "@/lib/api";
import { buttonVariants } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { cn } from "@/lib/utils";
import type { Product, Category } from "@/types";

export default async function HomePage() {
  let products: Product[] = [];
  let categories: Category[] = [];

  try {
    const [productsRes, categoriesRes] = await Promise.all([
      getProducts({ per_page: 8 }),
      getCategories(),
    ]);
    products = productsRes.data;
    categories = categoriesRes;
  } catch {
    // API may not be configured yet — render with empty data
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-neutral-950 to-neutral-800 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-neutral-400">
              New Collection
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Discover Premium
              <br />
              <span className="text-neutral-400">Craftsmanship</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-neutral-300">
              Curated products that blend quality materials with modern design.
              Elevate your style with our exclusive collections.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className={cn(buttonVariants({ size: "lg" }), "gap-2")}
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collections"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-neutral-600 text-white hover:bg-white/10"
                )}
              >
                View Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">
              Shop by Category
            </h2>
            <Link
              href="/collections"
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 3).map((category) => (
              <Link
                key={category.id}
                href={`/collections/${category.slug}?id=${category.id}`}
                className="group relative flex h-48 items-end overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-100 to-neutral-200 p-6 transition-shadow hover:shadow-lg"
              >
                <div>
                  <h3 className="text-xl font-bold">{category.name}</h3>
                  {category.description && (
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      {category.description}
                    </p>
                  )}
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground group-hover:text-foreground">
                    Browse <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={products} />
        </div>
      </section>

      {/* Banner */}
      <section className="bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-neutral-950 px-8 py-16 text-center text-white sm:px-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Quality You Can Trust
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-neutral-400">
              Every product is carefully selected and quality-checked before
              reaching you. Satisfaction guaranteed.
            </p>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "mt-8 gap-2"
              )}
            >
              Explore Our Collection <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
