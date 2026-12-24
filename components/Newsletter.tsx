"use client";import {useState} from "react";
export default function NewsletterSection(){const [done,setDone]=useState(false);return(<section className="my-16 rounded-3xl bg-sage-dark px-5 py-10 text-center text-white md:px-12"><h2 className="font-serif text-2xl md:text-3xl">Get Simple Wellness Ideas in Your Inbox</h2>
<p className="mx-auto mt-3 max-w-xl text-white/85">Occasional practical wellness guides, healthy habits and new articles from WellNest Daily.</p>
{done?<p role="status" className="mt-6 font-semibold">Demo only: sign-up is not connected yet, so no email was saved or sent.</p>:
<form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={e=>{e.preventDefault();setDone(true)}}><label htmlFor="nl" className="sr-only">Email address</label><input id="nl" type="email" required placeholder="Your email address" className="min-h-[48px] flex-1 rounded-xl px-4 text-ink"/><button className="min-h-[48px] rounded-xl bg-white px-6 font-semibold text-sage-dark hover:bg-sage-light">Subscribe</button></form>}
{!done&&<p className="mt-3 text-xs text-white/70">Demo form: no emails are collected or sent until a newsletter service is connected.</p>}</section>)}
