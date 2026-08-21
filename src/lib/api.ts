import type {
  ApiResponse,
  Category,
  InStockMeta,
  Product,
  ProductsPayload,
} from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://api.ordrpe.com/api/v1";

type FetchOptions = RequestInit & {
  token?: string;
  revalidate?: number | false;
};

async function apiFetch<T>(
  path: string,
  init?: FetchOptions,
): Promise<ApiResponse<T>> {
  const { token, headers, revalidate = 60, cache, ...rest } = init ?? {};

  const isServer = typeof window === "undefined";
  const response = await fetch(`${API_BASE}${path}`, {
    ...rest,
    cache,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(isServer && cache !== "no-store" && revalidate !== false
      ? { next: { revalidate } }
      : {}),
  });

  return (await response.json()) as ApiResponse<T>;
}

export async function getCategories() {
  const res = await apiFetch<Category[]>("/categories", { cache: "no-store" });
  if (!res.success || !Array.isArray(res.data)) return [] as Category[];
  return res.data.filter((c) => c.isActive !== false);
}

export async function getCategory(slug: string) {
  const res = await apiFetch<Category>(`/categories/${slug}`, {
    cache: "no-store",
  });
  return res.success ? res.data : null;
}

export async function getProducts(params?: {
  category?: string;
  inStock?: boolean;
  limit?: number;
  page?: number;
  q?: string;
}) {
  const search = new URLSearchParams();
  if (params?.category) search.set("category", params.category);
  if (params?.inStock) search.set("inStock", "true");
  if (params?.limit) search.set("limit", String(params.limit));
  if (params?.page) search.set("page", String(params.page));
  if (params?.q) search.set("q", params.q);

  const qs = search.toString();
  const path = params?.q
    ? `/products/search?${qs}`
    : `/products${qs ? `?${qs}` : ""}`;

  const res = await apiFetch<ProductsPayload>(path, { cache: "no-store" });
  if (!res.success || !res.data?.products) {
    return { products: [] as Product[], pagination: undefined };
  }
  return res.data;
}

export async function getProduct(slug: string) {
  const res = await apiFetch<Product>(`/products/${slug}`, {
    cache: "no-store",
  });
  return res.success ? res.data : null;
}

export async function getInStockMeta() {
  const res = await apiFetch<InStockMeta>("/products/in-stock-meta", {
    cache: "no-store",
  });
  return res.success ? res.data : { categories: [] };
}

export async function login(email: string, password: string) {
  return apiFetch<{ token?: string; accessToken?: string; user?: unknown }>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    },
  );
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
}) {
  return apiFetch<{ token?: string; accessToken?: string; user?: unknown }>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify(input),
      cache: "no-store",
    },
  );
}
