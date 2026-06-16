import type { Metadata } from "next";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { getProducts } from "@/lib/api";
import { ProductGrid } from "@/components/product/product-grid";
import { Pagination } from "@/components/product/pagination";
import type { Product } from "@/types";

export const metadata: Metadata = {
  title: "Search",
  description: "Search for products.",
};

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const page = Number(params.page) || 1;

  let products: Product[] = [];
  let meta = { current_page: 1, last_page: 1, per_page: 12, total: 0 };

  if (query) {
    try {
      const res = await getProducts({ page, per_page: 12, search: query });
      products = res.data;
      meta = res.meta;
    } catch {
      // ignore
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <Search className="h-6 w-6 text-muted-foreground" />
          <h1 className="text-3xl font-bold tracking-tight">
            {query ? `Results for "${query}"` : "Search"}
          </h1>
        </div>
        {query && (
          <p className="mt-2 text-muted-foreground">
            {meta.total} result{meta.total !== 1 ? "s" : ""} found
          </p>
        )}
      </div>

      {!query ? (
        <div className="py-16 text-center">
          <Search className="mx-auto h-16 w-16 text-muted-foreground/40" />
          <p className="mt-4 text-lg font-medium text-muted-foreground">
            Enter a search term to find products.
          </p>
        </div>
      ) : (
        <>
          <ProductGrid products={products} />
          <Suspense fallback={null}>
            <Pagination
              currentPage={meta.current_page}
              lastPage={meta.last_page}
              basePath="/search"
            />
          </Suspense>
        </>
      )}
    </div>
  );
}
