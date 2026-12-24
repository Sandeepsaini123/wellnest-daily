import ArticleCard from "./ArticleCard";import type {Article} from "@/data/articles";
export default function ArticleGrid({list}:{list:Article[]}){return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(a=><ArticleCard key={a.id} a={a}/>)}</div>}
