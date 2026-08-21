import Image from "next/image";
import Link from "next/link";
import { formatPkr, productImages } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const images = productImages(product);
  const image = images[0];
  const inStock = product.stock > 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden border border-[var(--line)] bg-white transition hover:border-black"
    >
      <div className="relative aspect-[4/5] bg-[var(--bg-soft)]">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[var(--muted)]">
            No image yet
          </div>
        )}
        <span
          className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ${
            inStock ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          {inStock ? "In stock" : "Sold out"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[11px] tracking-wide text-[var(--muted)] uppercase">
          {product.categoryId?.name ?? "Ordrpe"}
        </p>
        <h3 className="text-sm font-medium leading-snug">{product.name}</h3>
        <p className="mt-auto pt-2 text-sm font-semibold">
          {formatPkr(product.basePrice)}
        </p>
      </div>
    </Link>
  );
}
