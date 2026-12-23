"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { nav, profile, projects } from "@/data/profile";
import { asset, copyText, scrollToId, toggleTheme } from "@/lib/site";
import { Search } from "./Icons";

type Action = { label: string; group: string; run: () => void };

const openTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

const actions: Action[] = [
  ...nav.map((n) => ({ label: n.label, group: "Go to", run: () => scrollToId(n.id) })),
  ...projects.filter((p) => p.live || p.code).map((p) => ({ label: p.title, group: "Open project", run: () => openTab((p.live ?? p.code)!) })),
  { label: "Switch theme", group: "Action", run: () => toggleTheme() },
  { label: "Copy email address", group: "Action", run: () => void copyText(profile.email) },
  { label: "Download résumé", group: "Action", run: () => Object.assign(document.createElement("a"), { href: asset(profile.resume), download: "" }).click() },
  { label: "GitHub profile", group: "Link", run: () => openTab(profile.links.github) },
  { label: "LinkedIn profile", group: "Link", run: () => openTab(profile.links.linkedin) },
];

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const results = useMemo(
    () => actions.filter((a) => `${a.group} ${a.label}`.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  useEffect(() => {
    const open = () => {
      if (dialog.current?.open) return;
      setQuery("");
      setIndex(0);
      dialog.current?.showModal();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    addEventListener("open-palette", open);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("open-palette", open);
      removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.getElementById(`cmd-${index}`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  function choose(a?: Action) {
    if (!a) return;
    dialog.current?.close();
    a.run();
  }

  return (
    <dialog ref={dialog} className="palette" aria-label="Command menu" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search />
        <input
          autoFocus
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const step = e.key === "ArrowDown" ? 1 : -1;
              setIndex((i) => (results.length ? (i + step + results.length) % results.length : 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              choose(results[index]);
            }
          }}
          placeholder="Jump to a section, project or action…"
          className="w-full bg-transparent py-4 outline-none"
          role="combobox"
          aria-expanded
          aria-controls="cmd-list"
          aria-activedescendant={results.length ? `cmd-${index}` : undefined}
          aria-label="Search commands"
        />
      </div>
      <ul id="cmd-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
        {results.map((a, i) => (
          <li
            key={`${a.group}-${a.label}`}
            id={`cmd-${i}`}
            role="option"
            aria-selected={i === index}
            onPointerMove={() => setIndex(i)}
            onClick={() => choose(a)}
            className="flex cursor-pointer justify-between gap-4 rounded-xl px-3 py-2.5 aria-selected:bg-surface-2"
          >
            <span>{a.label}</span>
            <span className="font-mono text-xs text-muted">{a.group}</span>
          </li>
        ))}
        {!results.length && <li className="px-3 py-6 text-center text-muted">Nothing found.</li>}
      </ul>
    </dialog>
  );
}
