import { makeArticle, type Article, type ArticleInput } from "./types";

const inputs: ArticleInput[] = [
  {
    slug: "healthy-morning-drinks",
    title: "Healthy Morning Drinks to Support Your Routine",
    categorySlug: "weight-loss",
    heroImage: "weight-hero",
    publishedDate: "2026-09-18",
    readingTime: 6,
    featured: true,
    tags: ["drinks", "hydration", "morning"],
    excerpt:
      "Simple, low-sugar morning drinks that can fit a balanced routine, with honest expectations about what drinks can and cannot do.",
    takeaways: [
      "No drink burns fat or flushes toxins",
      "Water, tea and coffee without added sugar are simple options",
      "Watch added sugar in smoothies",
    ],
    content: [
      {
        h: "Set Realistic Expectations",
        p: [
          "No single drink causes weight loss. Beverages can support a routine mainly by replacing sugary drinks and helping you stay hydrated.",
          "Your liver and kidneys already handle waste removal, so 'detox' drinks are not needed.",
        ],
        tip: "Judge a drink by its ingredients and sugar content, not by its promises.",
      },
      {
        h: "Easy Morning Options",
        p: ["Choose what you enjoy so you will stick with it."],
        ul: [
          "Water with lemon or cucumber slices",
          "Unsweetened green or herbal tea",
          "Black coffee or coffee with a little milk",
          "A smoothie built on greens, berries and plain yogurt",
        ],
        img: "weight-fruit",
      },
      {
        h: "Common Mistakes to Avoid",
        p: ["Juice cleanses and 'skinny' teas often add cost without benefit."],
        ul: [
          "Adding lots of honey or syrup",
          "Relying on laxative-style teas",
          "Skipping meals in favor of a drink",
        ],
      },
    ],
    faq: [
      {
        q: "Do detox drinks flush toxins?",
        a: "There is no good evidence they do. Your body already removes waste through the liver and kidneys.",
      },
      {
        q: "Can drinks replace meals?",
        a: "Generally no. Balanced meals and overall habits matter more.",
      },
    ],
    care: "Talk to a healthcare professional before major diet changes, especially if you are pregnant, take medication or have a medical condition.",
    related: [],
  },
  {
    slug: "simple-fruit-infused-water-ideas",
    title: "Simple Fruit-Infused Water Ideas",
    categorySlug: "weight-loss",
    heroImage: "weight-fruit",
    publishedDate: "2026-09-08",
    readingTime: 4,
    tags: ["hydration", "fruit", "water"],
    excerpt:
      "Flavor plain water with fruit and herbs so staying hydrated feels easier.",
    takeaways: ["Slice fruit thin", "Chill 2 to 4 hours", "Use within a day"],
    content: [
      {
        h: "Combinations to Try",
        p: ["Infused water adds flavor without added sugar."],
        ul: [
          "Cucumber and mint",
          "Orange and ginger",
          "Strawberry and basil",
          "Lemon and lime",
        ],
        img: "weight-hero",
      },
      {
        h: "How to Make It",
        p: ["Add sliced fruit to a pitcher, fill with water and refrigerate."],
        ol: [
          "Wash the fruit",
          "Slice thinly",
          "Add herbs and water",
          "Chill and enjoy within 24 hours",
        ],
      },
    ],
    faq: [
      {
        q: "Does infused water help weight loss?",
        a: "It can help you drink more water in place of sugary drinks, but it is not a weight-loss solution on its own.",
      },
    ],
    care: "Consult a professional if you have a condition that limits fluid or sugar intake.",
    related: ["healthy-morning-drinks"],
  },
];

// IDs start at 101 for weight-loss (leaves room for gut-health to grow to 100)
export const weightLossArticles: Article[] = inputs.map((x, i) =>
  makeArticle(x, i + 101)
);
