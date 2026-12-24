import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { articles, getArticle } from "@/data/articles";
import { images } from "@/lib/images";
import { SITE } from "@/lib/site";
import ArticleHeader from "@/components/ArticleHeader";
import ArticleContent, { getHeads } from "@/components/ArticleContent";
import TableOfContents from "@/components/TableOfContents";
import ReadingProgress from "@/components/ReadingProgress";
import RelatedArticles from "@/components/RelatedArticles";

export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map((a) => ({ category: a.categorySlug, slug: a.slug }));

type P = { params: Promise<{ category: string; slug: string }> };

const imgUrl = (id: string) => {
  const s = images[id]?.src;
  return s ? (s.startsWith("http") ? s : SITE.url + s) : undefined;
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { category, slug } = await params;
  const a = getArticle(category, slug);
  if (!a) return {};
  const url = `/${category}/${slug}/`;
  const im = imgUrl(a.heroImage);
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: a.title,
      description: a.description,
      type: "article",
      url,
      publishedTime: a.publishedDate,
      modifiedTime: a.updatedDate,
      images: im ? [{ url: im, alt: images[a.heroImage].alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.description,
      images: im ? [im] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: P) {
  const { category, slug } = await params;
  const a = getArticle(category, slug);
  if (!a) notFound();

  const url = `${SITE.url}/${a.categorySlug}/${a.slug}/`;
  const popular = articles
    .filter((x) => x.featured && x.id !== a.id)
    .slice(0, 4);
  const heads = getHeads(a);
  const im = imgUrl(a.heroImage);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      image: im ? [im] : undefined,
      datePublished: a.publishedDate,
      dateModified: a.updatedDate,
      author: { "@type": "Organization", name: a.author },
      publisher: { "@type": "Organization", name: SITE.name },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: SITE.url },
        { name: a.category, item: `${SITE.url}/${a.categorySlug}/` },
        { name: a.title, item: url },
      ].map((x, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: x.name,
        item: x.item,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <ReadingProgress />
      {ld.map((j, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }}
        />
      ))}
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,780px)_260px] lg:justify-between">
          <div className="min-w-0">
            <ArticleHeader a={a} />
            <div className="mt-6 lg:hidden">
              <TableOfContents heads={heads} />
            </div>
            <ArticleContent a={a} />
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8 pt-2">
              <TableOfContents heads={heads} />
              <div>
                <h2 className="mb-3 font-serif text-lg">Popular Guides</h2>
                <ul className="space-y-3 text-sm">
                  {popular.map((p) => (
                    <li key={p.id}>
                      <Link
                        className="hover:text-sage-dark"
                        href={`/${p.categorySlug}/${p.slug}/`}
                      >
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
        <RelatedArticles article={a} />
      </div>
    </>
  );
}
