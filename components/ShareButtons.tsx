"use client";import {useState} from "react";
export default function ShareButtons({url,title,image}:{url:string;title:string;image?:string}){const [ok,setOk]=useState(false);const u=encodeURIComponent(url),t=encodeURIComponent(title);
const b="inline-flex min-h-[44px] items-center rounded-xl bg-white px-4 text-sm font-medium shadow-sm hover:bg-sage-light";
const pin=`https://www.pinterest.com/pin/create/button/?url=${u}&description=${t}${image?`&media=${encodeURIComponent(image)}`:""}`;
return(<div className="my-8"><p className="mb-2 text-sm font-semibold">Share this guide</p><div className="flex flex-wrap gap-2">
<a className={b} target="_blank" rel="noopener noreferrer" href={pin}>Pinterest</a><a className={b} target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${u}`}>Facebook</a>
<a className={b} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${t}%20${u}`}>WhatsApp</a><a className={b} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`}>X</a>
<button type="button" className={b} onClick={async()=>{try{await navigator.clipboard.writeText(url);setOk(true);setTimeout(()=>setOk(false),2000)}catch{}}}>{ok?"Copied!":"Copy Link"}</button></div></div>)}
