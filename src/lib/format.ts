export function formatPkr(amount: number | null | undefined) {
  const value = Number(amount ?? 0);
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function productImages(product: { images?: string[] | null }) {
  const images = (product.images ?? []).filter(
    (src): src is string => typeof src === "string" && src.trim().length > 0,
  );
  return images;
}
