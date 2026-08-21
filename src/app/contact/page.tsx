export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
        Customer care
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-cormorant)] text-5xl">
        Contact our team
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
        Need help with an order, quote, or product availability? Reach us on
        WhatsApp and we&apos;ll guide you through the next step.
      </p>
      <a
        href="https://wa.me/923001234567"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white"
      >
        Open WhatsApp chat
      </a>
    </div>
  );
}
