"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { experience, profile, projects, skills } from "@/data/profile";
import { asset, scrollToId, toggleTheme } from "@/lib/site";

const commands = ["help", "about", "skills", "projects", "experience", "contact", "resume", "theme", "clear"];

function run(input: string): ReactNode {
  const [cmd, arg] = input.toLowerCase().split(/\s+/);
  switch (cmd) {
    case "help":
      return <>Commands: <b>{commands.join("  ")}</b><br />Also: <b>open &lt;name&gt;</b>, e.g. open orderly-hub</>;
    case "about":
    case "whoami":
      return profile.summary;
    case "skills":
      return skills.map((s) => <div key={s.title}><b>{s.title}:</b> {s.items.join(", ")}</div>);
    case "projects":
    case "ls":
      return projects.map((p) => <div key={p.slug}><b>{p.slug}</b> — {p.tag}</div>);
    case "experience":
      return experience.map((e) => <div key={e.company}><b>{e.period}</b> {e.role}, {e.company}</div>);
    case "contact":
      return <>
        <a href={`mailto:${profile.email}`}>{profile.email}</a><br />
        <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </>;
    case "resume":
      return <a href={asset(profile.resume)} download>Download résumé (PDF)</a>;
    case "theme":
      return `Switched to ${toggleTheme()} mode.`;
    case "open": {
      const p = projects.find((x) => x.slug === arg);
      if (!p) return `No project called "${arg ?? ""}". Type "projects" to list them.`;
      const url = p.live ?? p.code;
      if (!url) {
        scrollToId("work");
        return `${p.title} has no public link. Scrolled to the work section.`;
      }
      return <>{p.title}: <a href={url} target="_blank" rel="noreferrer">{url}</a></>;
    }
    case "sudo":
      return "Nice try. You already have read access to the whole portfolio.";
    default:
      return `command not found: ${cmd}. Type "help".`;
  }
}

export default function Terminal() {
  const [log, setLog] = useState<{ id: number; cmd: string; out: ReactNode }[]>([]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const nextId = useRef(0);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [log]);

  function submit(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    history.current.push(cmd);
    cursor.current = history.current.length;
    setValue("");
    if (cmd.toLowerCase() === "clear") return setLog([]);
    const entry = { id: nextId.current++, cmd, out: run(cmd) };
    setLog((l) => [...l, entry]);
  }

  return (
    <div className="card spotlight overflow-hidden font-mono text-[13px] leading-relaxed">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <i className="size-3 rounded-full bg-[#ff5f57]" />
        <i className="size-3 rounded-full bg-[#febc2e]" />
        <i className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-muted">karan@portfolio — try it</span>
      </div>

      <div ref={screen} onClick={() => !getSelection()?.toString() && input.current?.focus()} className="h-80 overflow-y-auto p-4 sm:h-96" role="log" aria-live="polite">
        <pre className="whitespace-pre-wrap">
          <span className="tok-key">const</span> karan = {"{"}{"\n"}
          {"  "}role: <span className="tok-str">&quot;{profile.role}&quot;</span>,{"\n"}
          {"  "}stack: [<span className="tok-str">&quot;React&quot;</span>, <span className="tok-str">&quot;Next.js&quot;</span>, <span className="tok-str">&quot;Node&quot;</span>],{"\n"}
          {"  "}data: [<span className="tok-str">&quot;PostgreSQL&quot;</span>, <span className="tok-str">&quot;MongoDB&quot;</span>],{"\n"}
          {"  "}ships: <span className="tok-key">true</span>,{"\n"}
          {"}"};
        </pre>
        <p className="mt-3 text-muted">Type <b className="text-accent-ink">help</b>, or tap a command below.</p>
        {log.map((l) => (
          <div key={l.id} className="mt-3">
            <div><span className="text-accent-ink">❯</span> {l.cmd}</div>
            <div className="terminal-out text-muted">{l.out}</div>
          </div>
        ))}
        <form className="mt-3 flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); submit(value); }}>
          <span className="text-accent-ink" aria-hidden>❯</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              cursor.current = Math.max(0, Math.min(history.current.length, cursor.current + (e.key === "ArrowUp" ? -1 : 1)));
              setValue(history.current[cursor.current] ?? "");
            }}
            className="min-w-0 flex-1 bg-transparent text-base outline-none sm:text-[13px]"
            aria-label="Terminal command"
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            placeholder="help"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {["about", "projects", "skills", "contact"].map((c) => (
          <button key={c} type="button" onClick={() => submit(c)} className="chip cursor-pointer hover:border-accent-ink hover:text-fg">{c}</button>
        ))}
      </div>
    </div>
  );
}
