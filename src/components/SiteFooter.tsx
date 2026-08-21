import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-[family-name:var(--font-cormorant)] text-3xl tracking-tight">
            ORDRPE
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            Pakistan&apos;s premium portal for authentic USA brands — transparent
            PKR quotes, cargo handling, and nationwide delivery from Karachi.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase">
            Order portal
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[var(--muted)]">
            <Link href="/in-stock">In-Stock Arrivals</Link>
            <Link href="/catalog">Browse Categories</Link>
            <Link href="/about">About Our Portal</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase">
            Customer care
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[var(--muted)]">
            <Link href="/contact">Contact Our Team</Link>
            <Link href="/auth/login">My Account</Link>
            <a href="mailto:support@ordrpe.com">Email Support</a>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--line)] px-4 py-4 text-center text-xs text-[var(--muted)] sm:px-6">
        © {new Date().getFullYear()} ORDRPE (Private) Ltd. All Rights Reserved.
      </div>
    </footer>
  );
}
