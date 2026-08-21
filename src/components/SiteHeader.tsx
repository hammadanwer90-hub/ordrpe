"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Category } from "@/lib/types";

export function SiteHeader({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const roots = categories.filter((c) => !c.parentId);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/95 backdrop-blur">
      <div className="overflow-hidden bg-black text-white">
        <div className="flex w-max animate-marquee whitespace-nowrap py-2 text-[10px] font-semibold tracking-[0.22em] uppercase sm:text-[11px]">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center gap-6 px-6">
              <span>USA to Pakistan direct</span>
              <span aria-hidden>•</span>
              <span>100% authentic brands</span>
              <span aria-hidden>•</span>
              <span>Delivering nationwide from Karachi</span>
              <span aria-hidden>•</span>
              <span>Transparent PKR pricing</span>
              <span aria-hidden>•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="Ordrpe home">
          <Image
            src="/OrdrpeLogoBlack.png"
            alt="Ordrpe"
            width={140}
            height={44}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </Link>

        <form action="/in-stock" className="hidden flex-1 md:block">
          <label className="sr-only" htmlFor="site-search">
            Search products
          </label>
          <input
            id="site-search"
            name="q"
            placeholder="Search products or brands..."
            className="w-full rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-2.5 text-sm outline-none transition focus:border-black"
          />
        </form>

        <nav className="ml-auto flex items-center gap-2 text-sm sm:gap-3">
          <Link
            href="/in-stock"
            className={`hidden rounded-full px-3 py-2 font-medium sm:inline ${
              pathname.startsWith("/in-stock") ? "bg-black text-white" : "hover:bg-[var(--bg-soft)]"
            }`}
          >
            In Stock
          </Link>
          <Link href="/cart" className="rounded-full px-3 py-2 hover:bg-[var(--bg-soft)]">
            Cart
          </Link>
          <Link
            href="/auth/login"
            className="hidden rounded-full px-3 py-2 font-medium text-[var(--muted)] hover:text-black sm:inline"
          >
            Sign in
          </Link>
          <Link
            href="/auth/register"
            className="rounded-full bg-black px-3.5 py-2 text-xs font-semibold text-white sm:text-sm"
          >
            Signup to buy
          </Link>
          <button
            type="button"
            className="rounded-full border border-[var(--line)] px-3 py-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </nav>
      </div>

      <div className="hidden border-t border-[var(--line)] md:block">
        <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-2.5 text-sm sm:px-6">
          <Link href="/catalog" className="shrink-0 font-medium hover:opacity-70">
            Catalog
          </Link>
          {roots.map((category) => (
            <Link
              key={category._id}
              href={`/catalog/${category.slug}`}
              className="shrink-0 text-[var(--muted)] hover:text-black"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--line)] bg-white px-4 py-4 md:hidden">
          <form action="/in-stock" className="mb-4">
            <input
              name="q"
              placeholder="Search products..."
              className="w-full rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-2.5 text-sm outline-none"
            />
          </form>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/catalog" onClick={() => setOpen(false)}>
              Catalog
            </Link>
            <Link href="/in-stock" onClick={() => setOpen(false)}>
              In Stock
            </Link>
            {roots.map((category) => (
              <Link
                key={category._id}
                href={`/catalog/${category.slug}`}
                onClick={() => setOpen(false)}
              >
                {category.name}
              </Link>
            ))}
            <Link href="/auth/login" onClick={() => setOpen(false)}>
              Sign in
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
