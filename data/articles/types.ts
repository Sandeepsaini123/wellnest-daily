export type Section = {
  h: string;
  p: string[];
  ul?: string[];
  ol?: string[];
  tip?: string;
  img?: string;
  sub?: { h: string; p: string }[];
};

export type Promotion = {
  enabled: boolean;
  placementAfterSection: number;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  bullets: string[];
  buttonText: string;
  buttonUrl: string;
  ctaUrl: string;
  disclosure: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  description: string;
  heroImage: string;
  images: string[];
  author: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: number;
  tags: string[];
  takeaways: string[];
  content: Section[];
  faq: { q: string; a: string }[];
  care: string;
  relatedArticles: string[];
  featured: boolean;
  promotion?: Promotion;
};

const CAT: Record<string, string> = {
  "gut-health": "Gut Health",
  "weight-loss": "Weight Loss & Detox Drinks",
  "ear-health": "Ear Health",
  "teeth-whitening": "Teeth Whitening & Oral Care",
  "blood-sugar": "Blood Sugar Support",
  "nail-fungus": "Nail Fungus Treatment",
};

const BASE = "This article is for general education and is not medical advice. ";

type In = Omit<
  Article,
  | "id"
  | "category"
  | "author"
  | "images"
  | "description"
  | "care"
  | "relatedArticles"
  | "featured"
  | "updatedDate"
> & { care: string; featured?: boolean; related?: string[]; updated?: string };

// Each category file calls makeArticles([...]) with its own local counter start
export const makeArticle = (x: In, idNum: number): Article => {
  const { care, featured, related, updated, ...r } = x;
  return {
    ...r,
    id: String(idNum),
    category: CAT[x.categorySlug],
    author: "WellNest Editorial Team",
    description: x.excerpt,
    updatedDate: updated ?? x.publishedDate,
    images: x.content.flatMap((s) => (s.img ? [s.img] : [])),
    care: BASE + care,
    relatedArticles: related ?? [],
    featured: !!featured,
  };
};

export type ArticleInput = In;
