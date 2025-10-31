import Nav from "@/components/nav";
import { Section, Card, Badge, Row } from "@/components/ui";
import { hero, links, skills, projects, experience } from "@/data/content";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Page() {
  return (
    <>
      <Nav />
      <header className="max-w-4xl mx-auto px-4 pt-8 pb-4">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{hero.name}</h1>
        <p className="text-lg md:text-xl mt-2 text-[var(--muted)]">{hero.tagline}</p>
        <p className="mt-4 max-w-2xl">{hero.sub}</p>

        <div className="flex gap-4 mt-6 flex-wrap">
          <a
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--fg)] text-[var(--bg)] font-medium"
            href={links.resume_emb}
            target="_blank"
          >
            Resume (Embedded)
          </a>
          <a
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/20"
            href={links.resume_swe}
            target="_blank"
          >
            Resume (SWE)
          </a>
          <a className="inline-flex items-center" href={links.github} target="_blank">
            <Github size={20} />
          </a>
          <a className="inline-flex items-center" href={links.linkedin} target="_blank">
            <Linkedin size={20} />
          </a>
          <a className="inline-flex items-center" href={links.email}>
            <Mail size={20} />
          </a>
        </div>
      </header>

      <Section title="Skills">
        <Row>
          <Card>
            <h3 className="font-medium mb-2">Systems & Embedded</h3>
            <div className="flex flex-wrap gap-2">
              {skills.systems.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium mb-2">AI / Robotics</h3>
            <div className="flex flex-wrap gap-2">
              {skills.ai.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium mb-2">Software / Infra</h3>
            <div className="flex flex-wrap gap-2">
              {skills.soft.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </Card>
        </Row>
      </Section>

      <Section title="Projects">
        <div id="projects" className="grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <Card key={p.title}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                {p.status && <Badge>{p.status}</Badge>}
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">{p.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
              <div className="mt-3 flex gap-4 text-sm">
                {p.repo && (
                  <a className="underline" href={p.repo} target="_blank">
                    Repo
                  </a>
                )}
                {p.href && (
                  <a className="underline" href={p.href} target="_blank">
                    Demo
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Experience">
        <div id="experience" className="space-y-4">
          {experience.map((e, i) => (
            <Card key={i}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{e.role}</h3>
                <span className="text-sm text-[var(--muted)]">{e.time}</span>
              </div>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-sm">
                {e.bullets.map((b: string, j: number) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <footer className="max-w-4xl mx-auto px-4 py-10 text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} {hero.name}
      </footer>
    </>
  );
}
