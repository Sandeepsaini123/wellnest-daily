import type { Article } from "@/data/articles";
import { images } from "@/lib/images";
import { slugify } from "@/lib/site";
import ImageBox from "./ImageBox";
import FAQAccordion from "./FAQAccordion";
import PromoBanner from "./PromoBanner";

export const getHeads = (a: Article) => [
  ...a.content.map((s) => s.h),
  "Key Takeaways",
  "Frequently Asked Questions",
];

export default function ArticleContent({ a }: { a: Article }) {
  return (
    <div className="prose-wn">
      {a.content.map((s, i) => (
        <div key={s.h}>
          <section>
            <h2 id={slugify(s.h)}>{s.h}</h2>
            {s.p.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.ul && (
              <ul>
                {s.ul.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
            {s.ol && (
              <ol>
                {s.ol.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ol>
            )}
            {s.sub?.map((x) => (
              <div key={x.h}>
                <h3>{x.h}</h3>
                <p>{x.p}</p>
              </div>
            ))}
            {s.img && (
              <figure className="my-8">
                <ImageBox id={s.img} className="shadow-sm" />
                <figcaption className="mt-2 text-center text-sm text-ink/60">
                  {images[s.img]?.alt}
                </figcaption>
              </figure>
            )}
          </section>

          {/* Promo banner at specified position */}
          {a.promotion?.enabled &&
            a.promotion.placementAfterSection === i + 1 && (
              <PromoBanner promo={a.promotion} />
            )}
        </div>
      ))}

      {/* Key Takeaways — above FAQ */}
      <h2 id={slugify("Key Takeaways")}>Key Takeaways</h2>
      <ul>
        {a.takeaways.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      {/* After takeaways — curiosity CTA block */}
      {a.promotion?.enabled && (
        a.categorySlug === "nail-fungus" ? (
          <div className="my-8 rounded-2xl bg-sage-light px-6 py-6 ring-1 ring-sage/30">
            <p className="font-serif text-lg font-semibold text-ink">
              Before You Try Another Nail Fungus Solution, Take a Look at This...
            </p>
            <p className="mt-2 text-sm text-ink/75">
              Dealing with discolored, thickened, or unhealthy-looking nails? You may want to know more about the options available before deciding what to try next. Take a closer look at the ingredients, product details, and how this approach is designed to work. Sometimes, understanding your options is the first step toward making a better decision.
            </p>
            <a
              href={a.promotion.ctaUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sage-dark px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
            >
              See What You Should Know →
            </a>
          </div>
        ) : a.categorySlug === "teeth-whitening" ? (
          <div className="my-8 rounded-2xl bg-sage-light px-6 py-6 ring-1 ring-sage/30">
            <p className="font-serif text-lg font-semibold text-ink">
              Your Daily Dental Care Routine Might Be Missing Something...
            </p>
            <p className="mt-2 text-sm text-ink/75">
              Most people focus on brushing and flossing, but there&apos;s more to explore when it comes to maintaining a healthy-looking smile. Curious about what other options are available? Take a moment to discover the ingredients, approach, and details behind a different way to think about your dental care.
            </p>
            <a
              href={a.promotion.ctaUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sage-dark px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
            >
              Explore the Details →
            </a>
          </div>
        ) : (
          <div className="my-8 rounded-2xl bg-sage-light px-6 py-6 ring-1 ring-sage/30">
            <p className="font-serif text-lg font-semibold text-ink">
              Thousands of people have already visited the official website to discover what works for them.
            </p>
            <p className="mt-2 text-sm text-ink/75">
              Curious about what they found? If you&apos;re looking for a quicker way to explore the available options and get started, the official website is worth a visit. You might discover something you didn&apos;t expect.
            </p>
            <a
              href={a.promotion.ctaUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sage-dark px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
            >
              Discover What Others Are Choosing →
            </a>
          </div>
        )
      )}

      {/* FAQ */}
      <h2 id={slugify("Frequently Asked Questions")}>Frequently Asked Questions</h2>
      <FAQAccordion items={a.faq} />
    </div>
  );
}
