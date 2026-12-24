export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
};
export const categories: Category[] = [
  {
    slug: "gut-health",
    name: "Gut Health",
    short: "Gut Health",
    description:
      "Practical guides for better digestion, everyday food choices and healthy gut habits.",
    image: "gut-hero",
  },
  {
    slug: "weight-loss",
    name: "Weight Loss & Detox Drinks",
    short: "Weight Loss",
    description:
      "Realistic guides on hydration, healthy drinks and sustainable routines, without hype.",
    image: "weight-hero",
  },
  {
    slug: "ear-health",
    name: "Ear Health & Ear Pain Relief",
    short: "Ear Health",
    description:
      "Understand common ear symptoms, safe ear care and when to see a professional.",
    image: "ear-hero",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening & Oral Care",
    short: "Teeth Whitening",
    description:
      "Everyday oral care, stain prevention and safe whitening basics.",
    image: "teeth-hero",
  },
  {
    slug: "blood-sugar",
    name: "Blood Sugar Support",
    short: "Blood Sugar",
    description:
      "Balanced-eating and lifestyle habits that complement, never replace, medical care.",
    image: "sugar-hero",
  },
  {
    slug: "nail-fungus",
    name: "Nail Fungus Treatment",
    short: "Nail Fungus",
    description:
      "Foot and nail care basics, common signs and treatment options explained.",
    image: "nail-hero",
  },
];
export const getCategory = (s: string) => categories.find((c) => c.slug === s);
