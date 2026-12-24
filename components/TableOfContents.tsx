import {slugify} from "@/lib/site";
export default function TableOfContents({heads}:{heads:string[]}){const list=<ol className="space-y-2 text-sm">{heads.map(h=><li key={h}><a className="block py-1 text-ink/75 hover:text-sage-dark" href={`#${slugify(h)}`}>{h}</a></li>)}</ol>;
return(<><details className="mb-6 rounded-2xl bg-white p-4 lg:hidden"><summary className="min-h-[44px] cursor-pointer py-2 font-semibold">On this page</summary><div className="mt-2">{list}</div></details>
<nav aria-label="On this page" className="hidden lg:block"><h2 className="mb-3 font-serif text-lg">On This Page</h2>{list}</nav></>)}
