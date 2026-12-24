import type {MetadataRoute} from "next";import {categories} from "@/data/categories";import {articles} from "@/data/articles";import {SITE} from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap():MetadataRoute.Sitemap{const s=["","/topics","/search","/about","/contact","/privacy-policy","/terms","/affiliate-disclosure","/medical-disclaimer"].map(p=>({url:`${SITE.url}${p}${p?"/":""}`}));
return[...s,...categories.map(c=>({url:`${SITE.url}/${c.slug}/`})),...articles.map(a=>({url:`${SITE.url}/${a.categorySlug}/${a.slug}/`,lastModified:a.updatedDate}))]}
