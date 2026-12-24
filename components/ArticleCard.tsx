import Link from "next/link";import ImageBox from "./ImageBox";import type {Article} from "@/data/articles";
export default function ArticleCard({a,variant="card"}:{a:Article;variant?:"card"|"compact"|"grid"}){const href=`/${a.categorySlug}/${a.slug}/`;

if(variant==="grid")return(
  <article className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
    <div>
      <span className="inline-block rounded-full bg-sage-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sage-dark">{a.category}</span>
      <h3 className="mt-3 font-serif text-xl font-bold leading-snug">{a.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-ink/70">{a.excerpt}</p>
    </div>
    <Link href={href} className="mt-auto inline-block rounded-full bg-sage-dark px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 w-fit">Read Article</Link>
  </article>
);

if(variant==="compact")return(<article className="group rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 transition hover:shadow-md"><Link href={href} className="grid grid-cols-[104px_1fr] items-center gap-4 sm:grid-cols-[140px_1fr]"><div className="overflow-hidden rounded-xl"><ImageBox id={a.heroImage} sizes="140px" className="aspect-square rounded-xl transition duration-500 group-hover:scale-105"/></div>
<div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-sage-dark">{a.category}</p><h3 className="mt-1 font-serif text-base leading-snug sm:text-lg">{a.title}</h3><p className="mt-1 text-xs text-ink/60">{a.readingTime} min read</p></div></Link></article>);

return(<article className="group overflow-hidden rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-md"><Link href={href} className="block"><div className="overflow-hidden rounded-xl"><ImageBox id={a.heroImage} sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,380px" className="transition duration-500 group-hover:scale-105"/></div>
<div className="p-3"><p className="text-xs font-semibold uppercase tracking-wide text-sage-dark">{a.category}</p><h3 className="mt-1 font-serif text-xl leading-snug">{a.title}</h3><p className="mt-2 line-clamp-3 text-sm text-ink/70">{a.excerpt}</p><p className="mt-3 text-sm font-medium text-sage-dark">{a.readingTime} min read · Read Article →</p></div></Link></article>)}
