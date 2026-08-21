const FALLBACKS: Record<string, string> = {
  electronics:
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80",
  skincare:
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80",
  cosmetics:
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
  shoes:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
  "home-and-living":
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
  apple:
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
};

const DEFAULT_FALLBACK =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80";

export function categoryImage(category: {
  slug?: string;
  name?: string;
  image?: string;
  bannerImage?: string;
}) {
  if (category.image?.trim()) return category.image;
  if (category.bannerImage?.trim()) return category.bannerImage;

  const slug = (category.slug ?? "").toLowerCase();
  if (FALLBACKS[slug]) return FALLBACKS[slug];

  const name = (category.name ?? "").toLowerCase();
  for (const [key, url] of Object.entries(FALLBACKS)) {
    if (name.includes(key.replace(/-/g, " ")) || slug.includes(key)) {
      return url;
    }
  }

  return DEFAULT_FALLBACK;
}
