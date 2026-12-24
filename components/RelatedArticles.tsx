import {related} from "@/data/articles";import type {Article} from "@/data/articles";import ArticleCard from "./ArticleCard";
export default function RelatedArticles({article}:{article:Article}){const list=related(article,4);if(!list.length)return null;
return(<section className="mt-16" aria-labelledby="continue"><h2 id="continue" className="mb-6 font-serif text-3xl">Continue Reading</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map(r=><ArticleCard key={r.id} a={r}/>)}</div></section>)}
