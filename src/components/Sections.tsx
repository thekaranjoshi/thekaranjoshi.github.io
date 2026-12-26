import { experience, profile, skills } from "@/data/profile";
import CopyEmail from "./CopyEmail";
import { Arrow, GitHub, LinkedIn } from "./Icons";
import Section from "./Section";

export function Experience() {
  return (
    <Section id="experience" kicker="Career" title="Where I've" accent="worked.">
      <ol className="timeline space-y-5">
        {experience.map((e) => (
          <li key={e.company} data-reveal className="relative pl-8">
            <span className="timeline-dot" aria-hidden />
            <div className="card spotlight grid gap-4 p-6 sm:p-7 md:grid-cols-[15rem_1fr]">
              <div>
                <p className="font-mono text-xs text-accent-ink">{e.period}</p>
                <h3 className="mt-2 text-xl font-semibold">{e.company}</h3>
                <p className="text-sm text-muted">{e.role}</p>
              </div>
              <div>
                <ul className="bullets space-y-2">
                  {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {e.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" kicker="Toolbox" title="What I work" accent="with.">
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((s) => (
          <div key={s.title} data-reveal className={`card spotlight p-6 ${s.wide ? "md:col-span-2" : ""}`}>
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-muted">{s.text}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.items.map((i) => <li key={i} className="chip text-sm!">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" kicker="About me" title="The person behind the" accent="code.">
      <div className="grid gap-4 md:grid-cols-2">
        <div data-reveal className="card spotlight p-6 sm:p-8 md:row-span-3">
          <div className="space-y-4 text-lg text-muted">
            <p>
              I like the part before the code: understanding how a business actually works, then turning that into screens and
              workflows people can use without a manual.
            </p>
            <p>
              My path went from <strong className="text-fg">SAP ABAP at TCS</strong>, to{" "}
              <strong className="text-fg">full-stack healthcare and SaaS work</strong>, to ERP and business systems today.
              Along the way I&apos;ve learnt to pick up unfamiliar codebases quickly and take ownership of them.
            </p>
            <p>
              I use AI tools to move faster, and I stay responsible for the result: the technical decisions, the review and the
              testing.
            </p>
          </div>
        </div>

        <div data-reveal className="card spotlight p-6">
          <p className="font-mono text-xs text-accent-ink">Education · 2017 — 2021</p>
          <h3 className="mt-2 text-lg font-semibold">B.Tech in Computer Engineering</h3>
          <p className="text-sm text-muted">U.V. Patel College of Engineering, Ganpat University · CGPA 7.57</p>
          <p className="mt-2 text-sm text-muted">Major project graded A. Coursework included data structures, algorithms, databases, operating systems, computer networks, software engineering, cloud computing and machine learning.</p>
        </div>

        <div data-reveal className="card spotlight p-6">
          <p className="font-mono text-xs text-accent-ink">Certification · 2020</p>
          <h3 className="mt-2 text-lg font-semibold">Full-Stack Web Development</h3>
          <p className="text-sm text-muted">MERN stack program, Edureka</p>
          <a href={profile.links.certificate} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm underline underline-offset-4 hover:text-accent-ink">
            View certificate <Arrow width={14} height={14} />
          </a>
        </div>

        <div data-reveal className="card spotlight p-6">
          <p className="font-mono text-xs text-accent-ink">Recognition &amp; community</p>
          <ul className="bullets mt-3 space-y-1.5 text-sm">
            <li>Recognised for contributing to OpenHIT performance work at Optimoz</li>
            <li>BAPS volunteer and Yuva Karyakar, including seva at the Pramukh Swami Maharaj Shatabdi Mahotsav</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap py-20 sm:py-28">
      <div data-reveal className="card contact-glow px-6 py-16 text-center sm:px-12 sm:py-24">
        <h2 id="contact-title" className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Have something to <em className="serif text-accent-ink">build?</em>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
          Whether it&apos;s a role, a project or a question about my work, my inbox is open.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">Email me <Arrow /></a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="mt-6 flex justify-center gap-6 text-sm text-muted">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-fg"><GitHub /> GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-fg"><LinkedIn /> LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap flex flex-col items-center justify-between gap-2 border-t border-line py-8 text-sm text-muted sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Built with Next.js, TypeScript and Tailwind CSS · Press <kbd className="chip">Ctrl K</kbd></p>
    </footer>
  );
}
