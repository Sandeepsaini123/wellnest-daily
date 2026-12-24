import Image from "next/image";import {images} from "@/lib/images";
export default function ImageBox({id,className="",priority=false,sizes="(max-width:768px) 100vw, 760px"}:{id:string;className?:string;priority?:boolean;sizes?:string}){
const i=images[id]??images["gut-hero"];
return <Image src={i.src} alt={i.alt} width={1200} height={750} priority={priority} sizes={sizes} unoptimized={i.src.endsWith(".svg")} className={`aspect-[16/10] w-full rounded-2xl object-cover ${className}`}/>}
