import type { Promotion } from "@/data/articles/types";

export default function PromoBanner({ promo }: { promo: Promotion }) {
  if (!promo.enabled) return null;

  return (
    <aside
      aria-label="Sponsored content"
      className="my-10 overflow-hidden rounded-2xl bg-sage-light px-2 py-3 shadow-sm ring-1 ring-sage/30"
    >
      {/* Headline */}
      <h3 className="font-serif text-xl font-bold leading-snug text-ink md:text-2xl">
        {promo.title}
      </h3>

      {/* Description */}
      {promo.description && (
        <p className="mt-3 text-sm leading-relaxed text-ink/75 md:text-base">
          {promo.description}
        </p>
      )}

      {/* CTA Button with play icon */}
      <div className="mt-6">
        <a
          href={promo.buttonUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-sage-dark px-7 py-3 text-sm font-semibold text-white transition hover:bg-ink"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25">
            <span className="pl-0.5 text-xs">▶</span>
          </span>
          {promo.buttonText}
        </a>
      </div>
    </aside>
  );
}
