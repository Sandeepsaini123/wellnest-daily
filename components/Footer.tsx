
import Link from "next/link";
import { categories } from "@/data/categories";

const L = ({ h, c }: { h: string; c: [string, string][] }) => (
  <div>
    <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
      {h}
    </h2>
    <ul className="space-y-2 text-sm">
      {c.map(([t, u]) => (
        <li key={u}>
          <Link className="inline-block py-1 hover:text-white" href={u}>
            {t}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <p className="font-serif text-xl text-white">
            🌿 WellNest Daily
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6">
            Your everyday destination for practical wellness tips,
            helpful health insights, and simple lifestyle guidance
            to help you make informed choices and feel your best.
          </p>
        </div>

        <L
          h="Explore"
          c={[
            ["Home", "/"],
            ["Topics", "/topics/"],
            ["About", "/about/"],
            ["Contact", "/contact/"],
          ]}
        />

        <L
          h="Categories"
          c={categories.map(
            (c) => [c.short, `/${c.slug}/`] as [string, string],
          )}
        />

        <L
          h="Legal"
          c={[
            ["Privacy Policy", "/privacy-policy/"],
            ["Terms", "/terms/"],
            ["Affiliate Disclosure", "/affiliate-disclosure/"],
            ["Medical Disclaimer", "/medical-disclaimer/"],
          ]}
        />
      </div>

      {/* Copyright */}
      <p className="border-t border-white/10 px-4 py-5 text-center text-xs">
        © {new Date().getFullYear()} WellNest Daily. All rights reserved.
        Your daily guide to better-informed wellness choices.
      </p>
    </footer>
  );
}
