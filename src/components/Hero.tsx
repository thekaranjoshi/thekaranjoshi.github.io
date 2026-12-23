import { profile, stack, stats } from "@/data/profile";
import { asset } from "@/lib/site";
import { Arrow, Download, GitHub, LinkedIn, Mail } from "./Icons";
import Terminal from "./Terminal";

export default function Hero() {
  return (
    <div id="top" className="relative overflow-hidden">
      <div className="hero-bg" aria-hidden />

      <div className="wrap grid items-center gap-12 pt-32 pb-16 lg:grid-cols-[1.15fr_1fr] lg:pt-40">
        <div>
          <p className="rise chip inline-flex items-center gap-2">
            <span className="pulse" aria-hidden />
            {profile.role}
            <span className="hidden sm:inline">· {profile.location.split(",")[0]}, India</span>
          </p>
          <h1 className="rise mt-6 text-[clamp(2.6rem,7vw,4.75rem)] leading-[1.02] font-semibold tracking-tight [animation-delay:80ms]">
            I turn business problems into <em className="serif text-accent-ink">working web apps.</em>
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-muted [animation-delay:160ms]">
            I&apos;m <strong className="text-fg">{profile.name}</strong>, with 4+ years across healthcare, ERP and business
            software. React and Next.js up front, Node.js and SQL behind, tests all the way through.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:240ms]">
            <a href="#work" className="btn btn-primary">See my work <Arrow /></a>
            <a href={asset(profile.resume)} download className="btn btn-ghost">Résumé <Download /></a>
            <span className="flex gap-1">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub"><GitHub /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn"><LinkedIn /></a>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email"><Mail /></a>
            </span>
          </div>
        </div>

        <div className="rise min-w-0 [animation-delay:200ms]">
          <Terminal />
        </div>
      </div>

      <dl className="wrap grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} data-reveal className="card spotlight flex flex-col-reverse justify-end gap-1 p-5">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="marquee mt-14 border-y border-line py-4" aria-label={`Technologies: ${stack.join(", ")}`} role="img">
        <div className="marquee-track" aria-hidden>
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 font-mono text-sm whitespace-nowrap text-muted">
              {s} <span className="text-accent-ink">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
