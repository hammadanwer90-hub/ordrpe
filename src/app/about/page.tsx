export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
        About Ordrpe
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-cormorant)] text-5xl">
        A clearer way to shop USA brands in Pakistan.
      </h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
        <p>
          Ordrpe is a premium ordering portal that helps customers discover
          authentic USA brands with transparent PKR pricing and delivery
          support nationwide from Karachi.
        </p>
        <p>
          We focus on facilitation: verified sellers, clear quotes, and a
          catalog that shows real stock status — so sold-out items do not look
          buyable.
        </p>
      </div>
    </div>
  );
}
