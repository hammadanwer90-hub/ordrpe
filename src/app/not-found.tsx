import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-[family-name:var(--font-cormorant)] text-5xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        The page you requested is unavailable.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white"
      >
        Back home
      </Link>
    </div>
  );
}
