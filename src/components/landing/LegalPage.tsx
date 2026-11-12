import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="bg-bone pb-24 pt-36 text-bone-foreground">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="eyebrow text-primary">Información legal</p>
        <h1 className="font-display mt-4 text-4xl sm:text-6xl">{title}</h1>
        <div className="mt-10 space-y-6 leading-relaxed text-bone-muted [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-bone-foreground">
          {children}
        </div>
      </article>
    </main>
  );
}
