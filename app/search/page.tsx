import type {Metadata} from "next";import {articles} from "@/data/articles";import SearchClient from "@/components/SearchClient";
export const metadata:Metadata={title:"Search",description:"Search all WellNest Daily wellness guides.",alternates:{canonical:"/search/"}};
export default function Search(){return(<div className="mx-auto max-w-3xl px-4 py-10"><h1 className="mb-6 font-serif text-4xl">Search WellNest Daily</h1><SearchClient articles={articles}/></div>)}
