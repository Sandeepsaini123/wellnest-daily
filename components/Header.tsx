"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const navLink =
  "relative text-sm font-medium text-ink/70 transition-colors duration-200 hover:text-sage-dark after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-sage-dark after:transition-all after:duration-200 hover:after:w-full";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 select-none">
          <span className="font-serif text-2xl font-bold tracking-tight text-sage-dark">
            WellNest
          </span>
          <span className="font-serif text-2xl font-light tracking-tight text-ink/50">
            Daily
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          <Link className={navLink} href="/topics/">Wellness Topics</Link>
          <Link className={navLink} href="/about/">About</Link>
          <Link className={navLink} href="/contact/">Contact</Link>
        </nav>

        {/* Mobile hamburger button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink/70 transition hover:bg-sage-light xl:hidden"
        >
          {open ? (
            /* Cross icon */
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="4" x2="18" y2="18" />
              <line x1="18" y1="4" x2="4" y2="18" />
            </svg>
          ) : (
            /* Hamburger icon */
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6"  x2="19" y2="6"  />
              <line x1="3" y1="11" x2="19" y2="11" />
              <line x1="3" y1="16" x2="19" y2="16" />
            </svg>
          )}
        </button>

        {/* Mobile menu dropdown */}
        {open && (
          <nav
            aria-label="Mobile"
            className="absolute right-4 top-[68px] w-56 rounded-2xl border border-black/5 bg-white p-2 shadow-xl xl:hidden"
          >
            <Link href="/topics/" className="block rounded-xl px-4 py-3 text-sm font-medium text-ink/80 hover:bg-sage-light hover:text-sage-dark">Wellness Topics</Link>
            <Link href="/about/"  className="block rounded-xl px-4 py-3 text-sm font-medium text-ink/80 hover:bg-sage-light hover:text-sage-dark">About</Link>
            <Link href="/contact/" className="block rounded-xl px-4 py-3 text-sm font-medium text-ink/80 hover:bg-sage-light hover:text-sage-dark">Contact</Link>
          </nav>
        )}

      </div>
    </header>
  );
}
