import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories } from "@/lib/api";

export const metadata: Metadata = {
  title: "Collections",
  description: "Browse our product collections and categories.",
};

export default async function CollectionsPage() {
  let categories: Awaited<ReturnType<typeof getCategories>> = [];

  try {
    categories = await getCategories();
  } catch {
    // API may not be configured yet
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Collections</h1>
        <p className="mt-2 text-muted-foreground">
          Explore our curated collections.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            No collections available yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/collections/${category.slug}?id=${category.id}`}
              className="group flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-100 to-neutral-200 p-8 transition-shadow hover:shadow-lg"
            >
              <h2 className="text-2xl font-bold">{category.name}</h2>
              {category.description && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {category.description}
                </p>
              )}
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground group-hover:text-foreground">
                Browse Collection <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
