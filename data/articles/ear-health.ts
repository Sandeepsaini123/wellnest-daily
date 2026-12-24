import { makeArticle, type Article, type ArticleInput } from "./types";

const inputs: ArticleInput[] = [
  {
    slug: "common-causes-of-ear-discomfort",
    title: "Common Causes of Ear Discomfort",
    categorySlug: "ear-health",
    heroImage: "ear-hero",
    publishedDate: "2026-09-16",
    readingTime: 6,
    featured: true,
    tags: ["ear pain", "pressure", "earwax"],
    excerpt:
      "From pressure changes to earwax buildup: what may be behind ear discomfort and when to get it checked.",
    takeaways: [
      "Many causes are minor",
      "Never insert objects into the ear",
      "Seek care for severe pain, fever or hearing loss",
    ],
    content: [
      {
        h: "Frequent Causes",
        p: [
          "Ear discomfort has many possible causes, and only a clinician can tell which applies to you.",
        ],
        ul: [
          "Cold or sinus congestion",
          "Swimmer's ear after water exposure",
          "Earwax buildup",
          "Air-pressure changes",
          "Jaw or dental problems",
        ],
        img: "ear-hero",
      },
      {
        h: "What Helps at Home",
        p: [
          "For mild discomfort, rest and a warm compress held gently against the outer ear may be soothing. Keep the ear dry.",
        ],
        tip: "Do not put cotton swabs, hairpins or oils into the ear canal.",
      },
      {
        h: "Common Mistakes to Avoid",
        p: ["Digging at the ear can worsen problems."],
        ul: [
          "Using cotton swabs deeply",
          "Trying candles",
          "Ignoring pain that keeps growing",
        ],
      },
      {
        h: "When to Seek Medical Care",
        p: [
          "Get prompt care for severe pain, fever, discharge, sudden hearing loss, dizziness or swelling behind the ear. Children with ear pain should be assessed.",
        ],
      },
    ],
    faq: [
      {
        q: "Are cotton swabs safe?",
        a: "They can push wax deeper or injure the canal. Avoid inserting anything into the ear.",
      },
      {
        q: "How long can ear pain last before I call a doctor?",
        a: "If it lasts more than a day or two, or is severe, get it checked.",
      },
    ],
    care: "Seek prompt care for severe pain, fever, fluid drainage, sudden hearing loss or dizziness.",
    related: ["safe-ear-care-habits"],
  },
  {
    slug: "safe-ear-care-habits",
    title: "Safe Ear Care Habits for Everyday Life",
    categorySlug: "ear-health",
    heroImage: "ear-care",
    publishedDate: "2026-09-06",
    readingTime: 5,
    tags: ["ear hygiene", "earwax", "safety"],
    excerpt:
      "Ears largely clean themselves. Here is what to do, and what to skip, for healthy ears.",
    takeaways: [
      "Clean only the outer ear",
      "Dry ears after swimming",
      "Protect hearing from loud noise",
    ],
    content: [
      {
        h: "Keep It Simple",
        p: [
          "Earwax protects the canal and usually moves outward on its own. Wipe the outer ear with a soft cloth.",
        ],
        img: "ear-care",
      },
      {
        h: "Protect Your Hearing",
        p: ["Lower headphone volume and use ear protection at loud events."],
        ul: [
          "Follow the 60/60 idea: about 60% volume, 60 minutes at a time",
          "Wear earplugs at concerts",
        ],
      },
    ],
    faq: [
      {
        q: "Should I remove earwax myself?",
        a: "Usually not. If wax blocks your hearing, ask a clinician.",
      },
    ],
    care: "See a professional for hearing changes, ringing, pain or blocked-feeling ears that persist.",
    related: ["common-causes-of-ear-discomfort"],
  },
];

// IDs start at 201 for ear-health
export const earHealthArticles: Article[] = inputs.map((x, i) =>
  makeArticle(x, i + 201)
);
