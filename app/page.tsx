import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";
import { latestBalanced } from "@/data/articles";
import TopicCard from "@/components/TopicCard";
import ArticleCard from "@/components/ArticleCard";

const Head = ({
  eyebrow,
  children,
  id,
}: {
  eyebrow: string;
  children: React.ReactNode;
  id?: string;
}) => (
  <div className="mb-6 mt-16 md:mt-20">
    <p className="text-xs font-semibold uppercase tracking-widest text-sage-dark">
      {eyebrow}
    </p>
    <h2
      id={id}
      className="mt-1 scroll-mt-24 font-serif text-3xl md:text-4xl"
    >
      {children}
    </h2>
  </div>
);

export default function Home() {
  const fresh = latestBalanced(["gut-health", "nail-fungus", "teeth-whitening"]);

  return (
    <div>
      {/* Hero Section */}
      <div className="mx-auto max-w-[1600px] px-4 lg:px-10">
        <section className="grid items-center gap-8 pt-4 pb-10 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:pt-6 md:pb-12 lg:gap-12 lg:pt-8 lg:pb-16">

          {/* Left Content */}
          <div className="w-full">
            <p className="text-xs font-semibold uppercase tracking-widest text-sage-dark">
              Everyday wellness, explained clearly
            </p>

            <h1 className="mt-3 font-serif text-[2rem] leading-tight min-[380px]:text-4xl md:text-5xl lg:text-6xl">
              Simple Wellness Guidance for Everyday Life
            </h1>

            <p className="mt-4 text-base text-ink/75 md:text-lg">
              Explore practical, easy-to-understand guides covering gut
              health, healthy routines, oral care, blood sugar support
              and everyday wellness.
            </p>

            {/* Mobile Hero Image */}
<div className="my-6 block md:hidden">
  <Image
    src="/images/hero-home.jpg"
    alt="Everyday wellness lifestyle"
    width={1200}
    height={630}
    priority
    className="w-full h-auto rounded-2xl object-contain shadow-lg"
  />
</div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/topics/"
                className="min-h-[48px] rounded-xl bg-sage-dark px-6 py-3 text-center font-medium text-white transition hover:bg-ink"
              >
                Explore Wellness Topics
              </Link>

              <Link
                href="#latest"
                className="min-h-[48px] rounded-xl border border-sage-dark px-6 py-3 text-center font-medium text-sage-dark transition hover:bg-sage-light"
              >
                Read Latest Articles
              </Link>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="hidden md:flex w-full min-w-0 items-center justify-end">
            <Image
              src="/images/hero-home.jpg"
              alt="A person at a table with fresh vegetables and a glass of water, representing everyday wellness"
              width={1200}
              height={630}
              priority
              sizes="(max-width: 1200px) 55vw, 800px"
              className="w-full h-auto rounded-3xl object-contain shadow-lg"
            />
          </div>

        </section>
      </div>

      {/* Wellness Topics Section */}
      <section className="bg-white/60 py-2 -mt-10">
        <div className="mx-auto max-w-6xl px-4">

          <Head eyebrow="Start here">
            Explore Wellness Topics
          </Head>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <TopicCard key={c.slug} c={c} />
            ))}
          </div>

          {/* <div className="pb-1" /> */}
        </div>
      </section>

      {/* Latest Articles Section */}
      <div className="mx-auto max-w-6xl px-4">

        <Head eyebrow="Fresh reading" id="latest">
          Latest from WellNest Daily
        </Head>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fresh.map((a) => (
            <ArticleCard key={a.id} a={a} />
          ))}
        </div>

      </div>
      <div className="pb-12" />
    </div>
  );
}
