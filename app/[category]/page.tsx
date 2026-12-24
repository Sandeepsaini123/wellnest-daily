import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {categories,getCategory} from "@/data/categories";
import {byCategory} from "@/data/articles";
import CategoryHeader from "@/components/CategoryHeader";
import ArticleCard from "@/components/ArticleCard";

export const dynamicParams=false;
export const generateStaticParams=()=>categories.map(c=>({category:c.slug}));

type P={params:Promise<{category:string}>};

export async function generateMetadata({params}:P):Promise<Metadata>{
  const c=getCategory((await params).category);
  if(!c)return{};
  return{
    title:c.name,
    description:c.description,
    alternates:{canonical:`/${c.slug}/`},
    openGraph:{title:c.name,description:c.description,url:`/${c.slug}/`},
    twitter:{title:c.name,description:c.description}
  };
}

export default async function Cat({params}:P){
  const c=getCategory((await params).category);
  if(!c)notFound();
  const list=byCategory(c.slug);

  return(
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <CategoryHeader c={c} count={list.length}/>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(a=><ArticleCard key={a.id} a={a} variant="grid"/>)}
      </div>

      {list.length===0&&(
        <p className="mt-10 rounded-2xl bg-white p-6 text-ink/70">More {c.short} guides are on the way.</p>
      )}
    </div>
  );
}
