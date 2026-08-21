import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";

export const metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-[family-name:var(--font-cormorant)] text-5xl">Cart</h1>
      <div className="mt-8">
        <EmptyState
          title="Your cart is empty"
          description="Sign in to sync your cart across devices, or continue browsing in-stock arrivals."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/in-stock"
                className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white"
              >
                Shop in-stock
              </Link>
              <Link
                href="/auth/login"
                className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold"
              >
                Sign in
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
