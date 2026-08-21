import Image from "next/image";
import Link from "next/link";
import { CategoryCard } from "@/components/CategoryCard";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/api";

export default async function HomePage({
  searchParams,
}: PageProps<"/">) {
  const params = await searchParams;
  const selected = typeof params.cat === "string" ? params.cat : "all";

  const [categories, catalog] = await Promise.all([
    getCategories(),
    getProducts({
      limit: 12,
      category: selected === "all" ? undefined : selected,
    }),
  ]);

  const roots = categories.filter((c) => !c.parentId);
  const products = catalog.products;

  return (
    <div>
      <section className="relative min-h-[78vh] overflow-hidden bg-black text-white">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=80"
          alt="Premium shopping atmosphere"
          fill
          priority
          className="object-cover opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 sm:pb-20">
          <Image
            src="/OrdrpeLogoNew.png"
            alt="Ordrpe"
            width={220}
            height={74}
            className="mb-6 h-12 w-auto animate-fade-up sm:h-14"
            priority
          />
          <h1 className="max-w-3xl animate-fade-up font-[family-name:var(--font-cormorant)] text-5xl leading-[0.95] sm:text-7xl">
            Premium USA brands, delivered to Pakistan.
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up-delay text-base text-white/80 sm:text-lg">
            Transparent PKR quotes, authentic sourcing, and nationwide delivery
            from Karachi — without customs surprises.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up-delay-2">
            <Link
              href="/in-stock"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
            >
              Shop in-stock
            </Link>
            <Link
              href="/catalog"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white"
            >
              Browse catalog
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
              Departments
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl">
              Shop by category
            </h2>
          </div>
          <Link href="/catalog" className="text-sm font-medium hover:opacity-70">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roots.map((category) => (
            <CategoryCard key={category._id} category={category} />
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
                Featured
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl">
                Find your next arrival
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/"
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  selected === "all"
                    ? "bg-black text-white"
                    : "bg-white text-black border border-[var(--line)]"
                }`}
              >
                All
              </Link>
              {roots.map((category) => (
                <Link
                  key={category._id}
                  href={`/?cat=${category.slug}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    selected === category.slug
                      ? "bg-black text-white"
                      : "bg-white text-black border border-[var(--line)]"
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8">
            {products.length === 0 ? (
              <EmptyState
                title="No products in this category yet"
                description="Sellers are still stocking this department. Check in-stock arrivals or browse another category."
                action={
                  <Link
                    href="/in-stock"
                    className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    View in-stock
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
          </div>
        </div>
      </section>
    </div>
  );
}
