import Link from "next/link";
import { CategoryCard } from "@/components/CategoryCard";
import { getCategories } from "@/lib/api";

export const metadata = {
  title: "USA Brands & Sourcing Departments",
};

export default async function CatalogPage() {
  const categories = await getCategories();
  const departments = categories.filter((c) => c.level === 0 || !c.parentId);

  return (
    <div>
      <section className="bg-black px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase">
            USA Brand Directory
          </p>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-cormorant)] text-5xl leading-none sm:text-6xl">
            USA brands &amp; departments
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base">
            Browse product categories. We handle buying, cargo dispatch, and
            customs clearance straight to Pakistan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between text-sm text-[var(--muted)]">
          <p>
            <Link href="/">Home</Link> / Catalog
          </p>
          <p className="font-medium text-black">
            All departments ({departments.length})
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((category) => (
            <CategoryCard key={category._id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
