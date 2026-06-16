import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts, getCategories } from "@/lib/api";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductFilters } from "@/components/product/product-filters";
import { Pagination } from "@/components/product/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product, Category } from "@/types";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse our full collection of premium products.",
};

interface ProductsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function sortProducts(products: Product[], sort: string): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price_asc":
      return sorted.sort(
        (a, b) => (a.sale_price ?? a.price) - (b.sale_price ?? b.price)
      );
    case "price_desc":
      return sorted.sort(
        (a, b) => (b.sale_price ?? b.price) - (a.sale_price ?? a.price)
      );
    case "name_asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name_desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return sorted;
  }
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const category = typeof params.category === "string" ? params.category : undefined;
  const sort = typeof params.sort === "string" ? params.sort : "default";

  let products: Product[] = [];
  let meta = { current_page: 1, last_page: 1, per_page: 12, total: 0 };
  let categories: Category[] = [];

  try {
    const [productsRes, categoriesRes] = await Promise.all([
      getProducts({ page, per_page: 12, category_uuid: category }),
      getCategories(),
    ]);
    products = sortProducts(productsRes.data, sort);
    meta = productsRes.meta;
    categories = categoriesRes;
  } catch {
    // API may not be configured yet
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
        <p className="mt-2 text-muted-foreground">
          Browse our curated collection of premium products.
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-10 w-[420px]" />}>
        <ProductFilters categories={categories} />
      </Suspense>

      <div className="mt-8">
        <ProductGrid products={products} />
      </div>

      <Suspense fallback={null}>
        <Pagination
          currentPage={meta.current_page}
          lastPage={meta.last_page}
          basePath="/products"
        />
      </Suspense>
    </div>
  );
}
