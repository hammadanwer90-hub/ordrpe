import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getCategory, getProducts } from "@/lib/api";
import { categoryImage } from "@/lib/category-images";

export default async function CategoryPage({
  params,
}: PageProps<"/catalog/[slug]">) {
  const { slug } = await params;
  const [category, allCategories, catalog] = await Promise.all([
    getCategory(slug),
    getCategories(),
    getProducts({ category: slug, limit: 48 }),
  ]);

  const resolved =
    category ??
    allCategories.find((c) => c.slug === slug) ??
    null;

  const title = resolved?.name ?? slug;
  const image = resolved ? categoryImage(resolved) : categoryImage({ slug });

  return (
    <div>
      <section
        className="relative overflow-hidden bg-black px-4 py-16 text-white sm:px-6"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs text-white/70">
            <Link href="/catalog">Catalog</Link> / {title}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-cormorant)] text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75">
            Authentic listings sourced for Pakistan delivery with transparent
            PKR pricing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {catalog.products.length === 0 ? (
          <EmptyState
            title={`No products in ${title} yet`}
            description="This department is live, but inventory is still being added. Check back soon or browse in-stock arrivals."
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
            {catalog.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
