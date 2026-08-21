import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { getInStockMeta, getProducts } from "@/lib/api";

export const metadata = {
  title: "In-Stock Arrivals",
};

export default async function InStockPage({
  searchParams,
}: PageProps<"/in-stock">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : undefined;
  const category = typeof params.category === "string" ? params.category : undefined;

  const [meta, catalog] = await Promise.all([
    getInStockMeta(),
    getProducts({
      q,
      category,
      inStock: true,
      limit: 48,
    }),
  ]);

  // API currently returns out-of-stock items even with inStock=true; filter client-side.
  const products = catalog.products.filter((p) => p.stock > 0);
  const categories = meta.categories ?? [];

  return (
    <div>
      <section className="border-b border-[var(--line)] bg-[var(--bg-soft)] px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
            Ready to ship
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-cormorant)] text-5xl">
            In-stock arrivals
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
            Items already available for order. Sold-out listings are hidden so
            you only see what you can buy now.
          </p>
          <form className="mt-6 flex max-w-xl gap-2" action="/in-stock">
            <input
              name="q"
              defaultValue={q}
              placeholder="Search in-stock products..."
              className="flex-1 rounded-full border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none focus:border-black"
            />
            <button
              type="submit"
              className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap gap-2">
          <Link
            href="/in-stock"
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              !category ? "bg-black text-white" : "border border-[var(--line)]"
            }`}
          >
            All
          </Link>
          {categories.map((item) => (
            <Link
              key={item._id}
              href={`/in-stock?category=${item.slug}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                category === item.slug
                  ? "bg-black text-white"
                  : "border border-[var(--line)]"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <p className="mb-4 text-sm text-[var(--muted)]">
          Showing {products.length} result{products.length === 1 ? "" : "s"}
          {q ? ` for “${q}”` : ""}
        </p>

        {products.length === 0 ? (
          <EmptyState
            title="Nothing in stock right now"
            description="Inventory is updating. Browse the full catalog or check back soon for new arrivals."
            action={
              <Link
                href="/catalog"
                className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white"
              >
                Browse catalog
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
