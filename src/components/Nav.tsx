"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/profile";
import { asset, toggleTheme } from "@/lib/site";
import { Close, Menu, Moon, Search, Sun } from "./Icons";

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Highlight whichever section crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 print:hidden">
      <nav aria-label="Main" className="glass mx-auto flex max-w-5xl items-center gap-2 rounded-full px-2 py-2">
        <a href="#top" className="flex items-center gap-2.5 rounded-full pr-2" aria-label={`${profile.name}, back to top`}>
          <span className="grid size-9 place-items-center rounded-full bg-accent font-mono text-sm font-bold text-on-accent">KJ</span>
          <span className="hidden text-sm font-semibold sm:block">{profile.name}</span>
        </a>

        <ul className="mx-auto hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current]:bg-surface-2 aria-[current]:text-fg"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <button type="button" className="icon-btn w-auto! gap-1.5 px-3" onClick={() => dispatchEvent(new Event("open-palette"))} aria-label="Open command menu">
            <Search />
            <kbd className="hidden font-mono text-xs text-muted lg:block">Ctrl K</kbd>
          </button>
          <button type="button" className="icon-btn" onClick={(e) => toggleTheme(e.clientX, e.clientY)} aria-label="Switch colour theme">
            <Sun className="only-dark" />
            <Moon className="only-light" />
          </button>
          <a href={asset(profile.resume)} download className="btn btn-primary hidden py-2! text-sm sm:inline-flex">Résumé</a>
          <button type="button" className="icon-btn md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu">
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="glass mx-auto mt-2 max-w-5xl rounded-3xl p-2 md:hidden">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base hover:bg-surface-2">{n.label}</a>
            </li>
          ))}
          <li>
            <a href={asset(profile.resume)} download className="block rounded-2xl px-4 py-3 text-base text-accent-ink hover:bg-surface-2">Download résumé</a>
          </li>
        </ul>
      )}
    </header>
  );
}
