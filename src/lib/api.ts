import type {
  ProductListResponse,
  ProductDetail,
  Category,
} from "@/types";

const API_BASE = process.env.MOTEKI_API_URL || "https://api.moteki.co/api/v1/storefront";
const API_KEY = process.env.MOTEKI_API_KEY || "";

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function getProducts(params?: {
  page?: number;
  per_page?: number;
  category_uuid?: string;
  search?: string;
}): Promise<ProductListResponse> {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.per_page) searchParams.set("per_page", String(params.per_page));
  if (params?.category_uuid) searchParams.set("category_uuid", params.category_uuid);
  if (params?.search) searchParams.set("search", params.search);

  const query = searchParams.toString();
  return fetchAPI<ProductListResponse>(`/products${query ? `?${query}` : ""}`);
}

export async function getProduct(id: string): Promise<ProductDetail> {
  return fetchAPI<ProductDetail>(`/products/${id}`);
}

export async function getCategories(): Promise<Category[]> {
  return fetchAPI<Category[]>("/categories");
}
