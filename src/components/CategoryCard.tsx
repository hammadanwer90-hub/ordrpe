import Image from "next/image";
import Link from "next/link";
import { categoryImage } from "@/lib/category-images";
import type { Category } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  const src = categoryImage(category);

  return (
    <Link
      href={`/catalog/${category.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden bg-black text-white"
    >
      <Image
        src={src}
        alt={category.name}
        fill
        className="object-cover transition duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-[family-name:var(--font-cormorant)] text-3xl leading-none">
          {category.name}
        </h3>
        <p className="mt-2 text-xs text-white/75">
          Browse authentic listings in {category.name}
        </p>
        <span className="mt-3 inline-block text-xs font-semibold tracking-wide uppercase">
          View department →
        </span>
      </div>
    </Link>
  );
}
