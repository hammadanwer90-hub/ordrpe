import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import { formatPkr, productImages } from "@/lib/format";

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const images = productImages(product);
  const inStock = product.stock > 0;

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-soft)]">
          {images[0] ? (
            <Image
              src={images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-[var(--muted)]">
              Image coming soon
            </div>
          )}
        </div>
        {images.length > 1 ? (
          <div className="grid grid-cols-4 gap-2">
            {images.slice(0, 4).map((src) => (
              <div key={src} className="relative aspect-square bg-[var(--bg-soft)]">
                <Image src={src} alt="" fill className="object-cover" sizes="120px" />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div>
        <p className="text-xs tracking-wide text-[var(--muted)] uppercase">
          {product.categoryId?.name ?? "Ordrpe"}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-cormorant)] text-5xl leading-none">
          {product.name}
        </h1>
        <p className="mt-4 text-2xl font-semibold">{formatPkr(product.basePrice)}</p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {inStock
            ? `${product.stock} in stock`
            : "Currently sold out — ask about restock or preorder"}
          {product.deliveryTimeline
            ? ` · Delivery ${product.deliveryTimeline}`
            : null}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {inStock ? (
            <Link
              href="/cart"
              className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white"
            >
              Add to cart
            </Link>
          ) : (
            <span className="rounded-full bg-[var(--bg-soft)] px-6 py-3 text-sm font-semibold text-[var(--muted)]">
              Sold out
            </span>
          )}
          <Link
            href="/contact"
            className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold"
          >
            Contact support
          </Link>
        </div>

        <div className="mt-10 border-t border-[var(--line)] pt-6">
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Description
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--muted)]">
            {product.description?.trim() || "Details coming soon."}
          </p>
        </div>
      </div>
    </div>
  );
}
