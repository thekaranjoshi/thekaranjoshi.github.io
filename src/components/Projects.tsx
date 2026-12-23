"use client";

import { useState } from "react";
import { projects, type Project } from "@/data/profile";
import { asset } from "@/lib/site";
import { Arrow, GitHub } from "./Icons";
import Section from "./Section";

const filters = ["All", "Client", "Professional", "Personal"] as const;

function Visual({ type }: { type: NonNullable<Project["visual"]> }) {
  if (type === "pipeline") {
    return (
      <div className="flex w-full flex-col items-center gap-3 p-6 font-mono text-xs" role="img" aria-label="Campaign flow: template, contacts, schedule, send, then retry failed sends">
        <ol className="flex flex-wrap justify-center gap-2">
          {["Template", "Contacts", "Schedule", "Send"].map((step, i) => (
            <li key={step} className="node" style={{ animationDelay: `${i * 0.6}s` }}>{step}</li>
          ))}
        </ol>
        <span className="text-muted">↓ status logged</span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="node" style={{ animationDelay: "2.4s" }}>Failed?</span>
          <span className="spin text-lg text-accent-ink">↻</span>
          <span className="node" style={{ animationDelay: "3s" }}>Retry every 3–5 min</span>
        </div>
      </div>
    );
  }
  if (type === "schema") {
    return (
      <div className="w-full p-6 font-mono text-xs" role="img" aria-label="Members borrow books through loans, which can raise fines. 48 tests.">
        <div className="flex items-center justify-center gap-2">
          <span className="node">Member</span><span className="text-muted">─&lt;</span>
          <span className="node">Loan</span><span className="text-muted">&gt;─</span>
          <span className="node">Book</span>
        </div>
        <div className="mt-2 text-center text-muted">│</div>
        <div className="mt-2 text-center"><span className="node">Fine</span></div>
        <p className="mt-5 text-center text-accent-ink">✓ 48 xUnit tests</p>
      </div>
    );
  }
  return (
    <div className="grid w-full grid-cols-3 gap-2 p-6 font-mono text-xs" role="img" aria-label="Three panels: customer, seller and admin">
      {["Customer", "Seller", "Admin"].map((name) => (
        <div key={name} className="rounded-xl border border-line bg-surface p-3">
          <p className="mb-3 text-center">{name}</p>
          <i className="block h-1.5 rounded bg-accent/70" />
          <i className="mt-2 block h-1.5 w-3/4 rounded bg-surface-2" />
          <i className="mt-2 block h-1.5 w-1/2 rounded bg-surface-2" />
        </div>
      ))}
    </div>
  );
}

function Card({ p, wide }: { p: Project; wide: boolean }) {
  return (
    <article className={`card spotlight group flex flex-col overflow-hidden ${wide ? "md:col-span-2 lg:flex-row" : ""}`}>
      <div className={`flex min-h-56 items-center justify-center border-b border-line bg-surface-2 ${wide ? "lg:w-[55%] lg:border-r lg:border-b-0" : "flex-none md:h-[25.5rem]"}`}>
        {p.image ? (
          <div className="m-4 w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 sm:m-6">
            <div className="flex gap-1.5 px-3 py-2" aria-hidden>
              {[0, 1, 2].map((i) => <i key={i} className="size-2 rounded-full bg-line" />)}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(p.image.src)}
              alt={p.image.alt}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </div>
        ) : (
          p.visual && <Visual type={p.visual} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-xs tracking-wide text-accent-ink uppercase">{p.tag}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-3 text-muted">{p.blurb}</p>
        <ul className="bullets mt-4 space-y-1.5 text-sm">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        {p.note && <p className="mt-4 text-xs text-muted">{p.note}</p>}
        {(p.live || p.code) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary text-sm">Live site <Arrow /></a>}
            {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-ghost text-sm">Code <GitHub /></a>}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => filter === "All" || p.kind === filter);
  // A lone card on the last row stretches across, so the grid never has a gap.
  const half = shown.filter((p) => !p.featured);
  const orphan = half.length % 2 ? half.at(-1) : undefined;

  return (
    <Section id="work" kicker="Selected work" title="Things I've" accent="built.">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="chip cursor-pointer px-4! py-2! text-sm! aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent">
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {shown.map((p) => <Card key={p.slug} p={p} wide={!!p.featured || p === orphan} />)}
      </div>
    </Section>
  );
}
