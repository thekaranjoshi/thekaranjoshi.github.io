import type { ReactNode } from "react";

export default function Section({ id, kicker, title, accent, children }: {
  id: string;
  kicker: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap py-20 sm:py-28">
      <header data-reveal className="mb-10">
        <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{kicker}</p>
        <h2 id={`${id}-title`} className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {title} <em className="serif text-accent-ink">{accent}</em>
        </h2>
      </header>
      {children}
    </section>
  );
}
