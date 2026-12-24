import Link from "next/link";import type {Article} from "@/data/articles";import Breadcrumbs from "./Breadcrumbs";import ImageBox from "./ImageBox";
export default function ArticleHeader({a}:{a:Article}){return(<header><Breadcrumbs items={[{name:"Home",href:"/"},{name:a.category,href:`/${a.categorySlug}/`},{name:a.title}]}/>
<Link href={`/${a.categorySlug}/`} className="mt-5 inline-block rounded-full bg-sage-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sage-dark">{a.category}</Link>
<h1 className="mt-3 max-w-3xl font-serif text-3xl leading-tight md:text-5xl">{a.title}</h1><p className="mt-4 max-w-3xl text-lg text-ink/75 md:text-xl">{a.excerpt}</p>
<dl className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/60"><div className="flex gap-1"><dt className="sr-only">Author</dt><dd>By {a.author}</dd></div><div className="flex gap-1"><dt className="sr-only">Reading time</dt><dd>{a.readingTime} min read</dd></div></dl>
<ImageBox id={a.heroImage} priority sizes="(max-width:1024px) 100vw, 760px" className="mt-6 shadow-md"/></header>)}
