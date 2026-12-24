
import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  summary?: string;
  children: ReactNode;
}

export default function LegalPage({
  title,
  summary,
  children,
}: LegalPageProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:py-16">

      <h1 className="font-serif text-3xl md:text-4xl">
        {title}
      </h1>

      {summary && (
        <p className="mt-4 text-base leading-7 text-ink/75">
          {summary}
        </p>
      )}

      <div className="mt-10 space-y-5 text-base leading-7 text-ink/80 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-6 [&_a]:underline">
        {children}
      </div>

    </main>
  );
}
