import { makeArticle, type Article, type ArticleInput } from "./types";

const inputs: ArticleInput[] = [
  {
    slug: "everyday-habits-for-healthy-blood-sugar",
    title: "Everyday Habits That Support Healthy Blood Sugar",
    categorySlug: "blood-sugar",
    heroImage: "sugar-hero",
    publishedDate: "2026-09-17",
    readingTime: 7,
    featured: true,
    tags: ["blood sugar", "fiber", "walking", "meals"],
    excerpt:
      "Balanced meals, movement and sleep can support steady blood sugar. They complement, and never replace, medical care.",
    takeaways: [
      "Build balanced plates",
      "Include fiber and protein",
      "Walk after meals",
      "Never change medication without your clinician",
    ],
    content: [
      {
        h: "Build Balanced Plates",
        p: [
          "Pairing carbohydrates with fiber, protein and healthy fats tends to slow how quickly glucose rises.",
        ],
        ul: [
          "Half the plate non-starchy vegetables",
          "A palm-sized portion of protein",
          "A modest portion of whole-grain carbs",
        ],
        img: "sugar-hero",
      },
      {
        h: "Move After Meals",
        p: [
          "A short walk after eating can help muscles use glucose. Even 10 minutes may help.",
        ],
        img: "sugar-walk",
      },
      {
        h: "Sleep and Stress",
        p: [
          "Poor sleep and chronic stress can make blood sugar harder to manage, so protect your routine.",
        ],
      },
      {
        h: "Common Mistakes to Avoid",
        p: ["Extreme diets rarely last."],
        ul: [
          "Skipping meals",
          "Cutting all carbohydrates",
          "Stopping or changing medication on your own",
        ],
      },
    ],
    faq: [
      {
        q: "Can food replace diabetes medication?",
        a: "No. Lifestyle habits support care but do not replace medication or medical advice.",
      },
      {
        q: "How often should I check my blood sugar?",
        a: "Your healthcare team will advise based on your situation.",
      },
    ],
    care: "If you have diabetes or prediabetes, follow your care plan. Seek urgent care for very high or low readings, confusion, extreme thirst or fainting.",
    related: [],
  },
  {
    slug: "why-fiber-matters-for-blood-sugar",
    title: "Why Fiber Matters for Blood Sugar",
    categorySlug: "blood-sugar",
    heroImage: "sugar-walk",
    publishedDate: "2026-09-03",
    readingTime: 5,
    tags: ["fiber", "carbohydrates"],
    excerpt:
      "How fiber slows digestion and why it belongs on a balanced plate.",
    takeaways: [
      "Choose whole foods",
      "Go gradually",
      "Pair fiber with protein",
    ],
    content: [
      {
        h: "How Fiber Helps",
        p: [
          "Soluble fiber slows carbohydrate absorption, which can lead to steadier glucose after meals.",
        ],
        ul: ["Oats and beans", "Berries and apples", "Chia and flax"],
        img: "sugar-hero",
      },
      {
        h: "Getting Started",
        p: [
          "Swap refined grains for whole grains and add legumes twice a week.",
        ],
      },
    ],
    faq: [
      {
        q: "Is fiber a treatment for diabetes?",
        a: "No. It supports a healthy diet alongside professional care.",
      },
    ],
    care: "People on glucose-lowering medication should talk with their clinician before major diet changes.",
    related: ["everyday-habits-for-healthy-blood-sugar"],
  },
];

// IDs start at 401 for blood-sugar
export const bloodSugarArticles: Article[] = inputs.map((x, i) =>
  makeArticle(x, i + 401)
);
