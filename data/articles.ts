// ─── Re-export types ────────────────────────────────────────────────────────
export type { Section, Article, ArticleInput } from "./articles/types";

// ─── Per-category article arrays ────────────────────────────────────────────
// To add articles: open the matching file in data/articles/ and append to its inputs array.
import { gutHealthArticles }      from "./articles/gut-health";
import { weightLossArticles }     from "./articles/weight-loss";
import { earHealthArticles }      from "./articles/ear-health";
import { teethWhiteningArticles } from "./articles/teeth-whitening";
import { bloodSugarArticles }     from "./articles/blood-sugar";
import { nailFungusArticles }     from "./articles/nail-fungus";

// ─── Combined list (order = display order on homepage / search) ──────────────
export const articles = [
  ...gutHealthArticles,
  ...weightLossArticles,
  ...earHealthArticles,
  ...teethWhiteningArticles,
  ...bloodSugarArticles,
  ...nailFungusArticles,
];

// ─── Helpers (same API as before — nothing else needs to change) ─────────────
import type { Article } from "./articles/types";

export const getArticle = (categorySlug: string, slug: string) =>
  articles.find((x) => x.categorySlug === categorySlug && x.slug === slug);

export const byCategory = (categorySlug: string) =>
  articles.filter((x) => x.categorySlug === categorySlug);

export const latest = () =>
  [...articles].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));

// Returns `perCategory` latest articles from each category, interleaved by date.
export const latestBalanced = (
  slugs: string[],
  perCategory = 2
): Article[] => {
  const picked = slugs.flatMap((slug) =>
    [...articles]
      .filter((a) => a.categorySlug === slug)
      .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
      .slice(0, perCategory)
  );
  return picked.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
};

export const related = (x: Article, limit = 4) =>
  articles
    .filter((y) => y.id !== x.id)
    .map((y) => ({
      y,
      s:
        (x.relatedArticles.includes(y.slug) ? 5 : 0) +
        (y.categorySlug === x.categorySlug ? 3 : 0) +
        y.tags.filter((t) => x.tags.includes(t)).length,
    }))
    .filter((o) => o.s > 0)
    .sort((p, q) => q.s - p.s)
    .slice(0, limit)
    .map((o) => o.y);
