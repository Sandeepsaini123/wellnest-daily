import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <p className="mt-3 text-ink/70">That page has moved or does not exist.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-sage-dark px-6 py-3 text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
