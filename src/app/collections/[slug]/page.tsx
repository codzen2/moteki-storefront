import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Suspense } from "react";
import { getProducts } from "@/lib/api";
import { ProductGrid } from "@/components/product/product-grid";
import { Pagination } from "@/components/product/pagination";
import type { Product } from "@/types";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: name,
    description: `Browse products in the ${name} collection.`,
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: CollectionPageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const categoryId = typeof sp.id === "string" ? sp.id : undefined;
  const page = Number(sp.page) || 1;
  const collectionName = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  let products: Product[] = [];
  let meta = { current_page: 1, last_page: 1, per_page: 12, total: 0 };

  if (categoryId) {
    try {
      const res = await getProducts({
        page,
        per_page: 12,
        category_uuid: categoryId,
      });
      products = res.data;
      meta = res.meta;
    } catch {
      // ignore
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/collections" className="hover:text-foreground">
          Collections
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{collectionName}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{collectionName}</h1>
        <p className="mt-2 text-muted-foreground">
          {meta.total} product{meta.total !== 1 ? "s" : ""}
        </p>
      </div>

      <ProductGrid products={products} />

      <Suspense fallback={null}>
        <Pagination
          currentPage={meta.current_page}
          lastPage={meta.last_page}
          basePath={`/collections/${slug}`}
        />
      </Suspense>
    </div>
  );
}
