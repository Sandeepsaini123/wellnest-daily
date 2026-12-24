"use client";import {useEffect,useState} from "react";
export default function ReadingProgress(){const [p,setP]=useState(0);useEffect(()=>{const f=()=>{const d=document.documentElement;const t=d.scrollHeight-d.clientHeight;setP(t>0?Math.min(100,(d.scrollTop/t)*100):0)};f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);
return <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1"><div className="h-full bg-sage transition-[width] duration-100" style={{width:`${p}%`}}/></div>}
